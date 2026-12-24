package com.trusthold.auth.service;

import com.trusthold.auth.dtos.LoginUserDto;
import com.trusthold.auth.dtos.RegisterOAuthUserDto;
import com.trusthold.auth.dtos.RegisterUserDto;
import com.trusthold.auth.model.AuthUser;
import com.trusthold.mail.events.UserRegisteredEvent;
import com.trusthold.shared.Guard;
import com.trusthold.shared.exception.AppException;
import com.trusthold.shared.exception.AuthException;
import com.trusthold.user.model.AuthProvider;
import com.trusthold.user.model.User;
import com.trusthold.user.repository.UserRepository;
import com.trusthold.user.service.UserHelper;
import com.trusthold.user.service.UserMapper;
import com.trusthold.user.service.UserService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotNull;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.context.ApplicationEventPublisher;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.validation.annotation.Validated;

import java.util.Locale;
import java.util.UUID;

/**
 * Handles authentication use case: local and Google OAuth user registration, login
 * logout, and token refresh
 *
 * <p>Tokens are delivered as HttpOnly cookies (see {@link CookieService}), never in
 * response bodies. Each user has exactly one active refresh token at a time
 * (see {@link ActiveRefreshTokenService}), so logging in again on a second
 * device replaces the first session's refresh token.
 * </p>
 *
 * <p>User Mapper maps the dtos to entities (see {@link UserMapper}).</p>
 * <p>Token creation and verification lives in {@link JwtService}. This class only uses it.</p>
 *
 * @see UserService
 * @see UserRepository
 * @see UserMapper
 * @see PasswordEncoder
 * @see JwtService
 * @see CookieService
 * @see ActiveRefreshTokenService
 */
@Service
@RequiredArgsConstructor
@Validated
@Slf4j
public class AuthService {

  private final UserMapper userMapper;
  private final UserService userService;
  private final UserHelper userHelper;
  private final UserRepository userRepository;
  private final PasswordEncoder passwordEncoder;
  private final JwtService jwtService;
  private final CookieService cookieService;
  private final ActiveRefreshTokenService activeRefreshTokenService;
  private final ApplicationEventPublisher applicationEventPublisher;

  /**
   * Registers a user with email and password.
   * The password is hashed before saving; the raw value is never stored or logged.
   *
   * @param registerUserDto the new user's registration details
   * @throws AppException if the username is taken or the email is already registered
   */
  @Transactional
  public void registerLocalUser(RegisterUserDto registerUserDto) {
    log.debug("Registering local user: {}", registerUserDto.username());

    if(userRepository.existsByUsername(registerUserDto.username())) {
      log.debug("Registration local user rejected: username already taken");
      throw new AppException(AuthException.USERNAME_ALREADY_EXISTS);
    }

    if(userRepository.existsByEmail(registerUserDto.email().toLowerCase(Locale.ROOT))) {
      log.debug("Registration local user rejected: email already taken");
      throw new AppException(AuthException.EMAIL_ALREADY_EXISTS);
    }

    User user = userMapper.createUserDtoToUser(registerUserDto);
    user.setAuthProvider(AuthProvider.LOCAL);
    user.setPassword(passwordEncoder.encode(user.getPassword()));
    User savedUser = userRepository.save(user);

    log.info("User registered: userId={}, provider={}", savedUser.getId(), savedUser.getAuthProvider());
    applicationEventPublisher.publishEvent(new UserRegisteredEvent(savedUser.getEmail(), savedUser.getRole().toString(), savedUser.getUsername()));
  }

  /**
   * Creates a user from Google account details. No password is set, because
   * Google verifies the identity.
   *
   * @return the saved user, so the OAuth success handler can issue tokens for it
   * @throws AppException if the username is taken or the email is already registered
   */
  // @Valid because it is called from OAuthSuccessHandler not from a validated source
  @Transactional
  public User registerOAuthUser(@NotNull @Valid RegisterOAuthUserDto registerOAuthUserDto){
    log.debug("Registering OAuth User: {}", registerOAuthUserDto.username());

    if(userRepository.existsByUsername(registerOAuthUserDto.username())) {
      log.debug("OAuth registration rejected: username already taken");
      throw new AppException(AuthException.USERNAME_ALREADY_EXISTS);
    }

    if(userRepository.existsByEmail(registerOAuthUserDto.email().toLowerCase(Locale.ROOT))) {
      log.debug("OAuth registration rejected: email already taken");
      throw new AppException(AuthException.EMAIL_ALREADY_EXISTS);
    }

    User user = userMapper.createOAuthUserDtoToUser(registerOAuthUserDto);
    user.setAuthProvider(AuthProvider.GOOGLE);
    User savedUser = userRepository.save(user);
    log.info("OAuth User registered: userId={}, provider={}", savedUser.getId(), savedUser.getAuthProvider());
    applicationEventPublisher.publishEvent(new UserRegisteredEvent(savedUser.getEmail(), savedUser.getRole().toString(), savedUser.getUsername()));

    return savedUser;
  }

  /**
   * Authenticates a local user and starts a session.
   *
   * <p>On success: access and refresh tokens are written to cookies on the response,
   * the refresh token becomes the user's single active one, and the last-login
   * time is updated.
   * <p>
   * Only used for local authentication.
   *
   * @param loginUserDto email and raw password from the request
   * @param response     receives the token cookies
   * @throws AppException if no user has this email or the password does not match
   */
  @Transactional
  public void loginUser(LoginUserDto loginUserDto, HttpServletResponse response) {
    log.debug("Login attempt");

    User user = userHelper.getByEmail(loginUserDto.email());

    if(user.getAuthProvider() != AuthProvider.LOCAL) {
      log.warn("Login failed: user is not local, userId={}", user.getId());
      throw new AppException(AuthException.INVALID_CREDENTIALS);
    }

    if(!passwordEncoder.matches(loginUserDto.password(), user.getPassword())) {
      log.warn("Login failed: wrong password, userId={}", user.getId());
      throw new AppException(AuthException.INVALID_CREDENTIALS);
    }

    String newRefreshToken = jwtService.generateRefreshToken(user);
    String newAccessToken = jwtService.generateAccessToken(user);

    activeRefreshTokenService.storeActiveRefreshToken(user.getId(), newRefreshToken);
    userService.updateUserLastLoginTime(user.getId());

    response.addCookie(cookieService.createRefreshTokenCookie(newRefreshToken));
    response.addCookie(cookieService.createAccessTokenCookie(newAccessToken));

    log.info("User logged in: userId={}", user.getId());
  }

  /**
   * Issues a new access/refresh token pair from the refresh-token cookie.
   * The old refresh token is invalidated (rotation), so a stolen token can be
   * used at most once.
   *
   * @throws AppException() if the cookie is missing, or the token is expired/tampered with
   */
  @Transactional
  public void refreshToken(HttpServletRequest request, HttpServletResponse response){
    log.debug("Refreshing Token");

    String refreshToken = cookieService.getRefreshTokenCookie(request);

    if (refreshToken == null || refreshToken.isBlank()) {
      log.debug("Refresh token rejected: no refresh token cookie");
      throw new AppException(AuthException.INVALID_TOKEN);
    }
    if (!activeRefreshTokenService.isRefreshTokenActive(refreshToken)) {
      log.warn("Refresh token rejected: token is not the active one (possible reuse)");
      throw new AppException(AuthException.INVALID_TOKEN);
    }

    String userId = jwtService.validateRefreshToken(refreshToken);
    User user = userHelper.getById(UUID.fromString(userId));
    String newRefreshToken = jwtService.generateRefreshToken(user);
    String newAccessToken = jwtService.generateAccessToken(user);

    activeRefreshTokenService.removeActiveRefreshToken(user.getId());
    activeRefreshTokenService.storeActiveRefreshToken(user.getId(), newRefreshToken);

    response.addCookie(cookieService.createRefreshTokenCookie(newRefreshToken));
    response.addCookie(cookieService.createAccessTokenCookie(newAccessToken));

    log.info("Token refreshed userId={}", user.getId());
  }

  /**
   * Ends the session: deletes both token cookies and invalidates the active
   * refresh token, so it cannot be used again even if it was copied elsewhere.
   *
   * @throws AppException if there is no authenticated user
   */
  @Transactional
  @PreAuthorize("isAuthenticated()")
  public void logoutUser(HttpServletResponse response, AuthUser authUser){
    Guard.requireNotNull(authUser, new AppException(AuthException.INVALID_TOKEN));

    cookieService.deleteRefreshTokenCookie(response);
    cookieService.deleteAccessTokenCookie(response);
    activeRefreshTokenService.removeActiveRefreshToken(authUser.id());
    log.info("User logged out: userId={}", authUser.id());
  }
}
