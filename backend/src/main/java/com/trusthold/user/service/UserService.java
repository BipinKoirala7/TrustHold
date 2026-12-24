package com.trusthold.user.service;

import com.trusthold.auth.model.AuthUser;
import com.trusthold.shared.Guard;
import com.trusthold.shared.exception.AppException;
import com.trusthold.shared.exception.AuthException;
import com.trusthold.user.dtos.PublicUserDto;
import com.trusthold.user.dtos.UpdateUserDto;
import com.trusthold.user.model.User;
import com.trusthold.user.repository.UserRepository;
import jakarta.validation.constraints.NotNull;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.validation.annotation.Validated;

import java.time.Instant;
import java.util.UUID;

/**
 * User writes and profile operations.
 *
 * <p>Authentication itself (login, tokens, registration) lives in {@link com.trusthold.auth.service.AuthService};
 * this class handles user record changes.
 *
 */
@Service
@RequiredArgsConstructor
@Validated
@Slf4j
public class UserService {

  private final UserRepository userRepository;
  private final UserLookup userLookup;
  private final UserMapper userMapper;

  /**
   * Returns the profile of the currently authenticated user.
   * The result is a {@link PublicUserDto}, so internal fields such as the
   * password hash are never exposed.
   *
   * @throws AppException if there is no authenticated user or the user is not found
   */
  @PreAuthorize("isAuthenticated()")
  public PublicUserDto getAuthenticatedUser(AuthUser authUser){
    Guard.requireNotNull(authUser, new AppException(AuthException.INVALID_TOKEN));
    log.info("Getting authenticated user for user: {}", authUser.id());

    User user = userLookup.getById(authUser.id());
    return userMapper.userToPublicUserDto(user);
  }

  /**
   * Updates the authenticated user's own profile with the fields in the DTO.
   * Users can only update themselves: the target is taken from the token,
   * never from the request body.
   *
   * @throws AppException if there is no authenticated user or the user is not found
   */
  @Transactional
  @PreAuthorize("isAuthenticated()")
  public void updateUser(AuthUser authUser, UpdateUserDto updateUserDto){
    Guard.requireNotNull(authUser, new AppException(AuthException.INVALID_TOKEN));
    log.debug("Updating user for user: userId={}", authUser.id());

    User user = userLookup.getById(authUser.id());

    userMapper.updateUserFromDto(updateUserDto, user);
    userRepository.save(user);

    log.info("User profile updated: userId={}", user.getId());
  }

  @Transactional
  public User createUser(@NotNull User user) {
    return userRepository.save(user);
  }

  @Transactional
  public void updateUserPassword(@NotNull User user, @NotNull String passwordHash) {
    user.setPassword(passwordHash);
    userRepository.save(user);
  }

  /**
   * Records the current time as the user's last login without loading the user entity.
   *
   * @param userId the id of the user to update
   */
  @Transactional
  public void updateUserLastLoginTime(@NotNull UUID userId) {
    log.debug("Updating last login time: userId={}", userId);
    userRepository.updateUserLastLoginTime(userId, Instant.now());
  }
}