package com.trusthold.user.service;

import com.trusthold.auth.model.AuthUser;
import com.trusthold.shared.Guard;
import com.trusthold.shared.exception.AppException;
import com.trusthold.shared.exception.AuthException;
import com.trusthold.shared.exception.UserException;
import com.trusthold.user.dtos.PublicUserDto;
import com.trusthold.user.dtos.UpdateUserDto;
import com.trusthold.user.model.Role;
import com.trusthold.user.model.User;
import com.trusthold.user.repository.UserRepository;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.validation.annotation.Validated;

import java.time.Instant;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

/**
 * User profile, lookup and write operations.
 *
 * <p>Methods fall into two groups:
 * <ul>
 *   <li><b>Controller methods</b> take an {@link AuthUser} and act only on the
 *       current user. Other services should not call them.</li>
 *   <li><b>Internal methods</b> (lookups and writes) are for other services.
 *       They perform no authorization checks, so the caller must do that.</li>
 * </ul>
 *
 * <p>Authentication itself (login, tokens, registration) lives in
 * {@link com.trusthold.auth.service.AuthService}.
 */
@Service
@RequiredArgsConstructor
@Validated
@Slf4j
public class UserService {

  private final UserRepository userRepository;
  private final UserMapper userMapper;

  // ---------- Controller methods: current user only ----------

  /**
   * Returns the profile of the currently authenticated user.
   * The result is a {@link PublicUserDto}, so internal fields such as the
   * password hash are never exposed.
   *
   * <p>For controllers only. Services that need a user should call {@link #getById}.
   *
   * @throws AppException if there is no authenticated user or the user is not found
   */
  @PreAuthorize("isAuthenticated()")
  public PublicUserDto getAuthenticatedUser(AuthUser authUser){
    Guard.requireNotNull(authUser, AuthException.invalidToken());
    log.info("Getting authenticated user for user: {}", authUser.id());

    User user = getById(authUser.id());
    return userMapper.userToPublicUserDto(user);
  }

  /**
   * Updates the authenticated user's own profile with the fields in the DTO.
   * Users can only update themselves: the target is taken from the token,
   * never from the request body.
   *
   * <p>For controllers only.
   *
   * @throws AppException if there is no authenticated user or the user is not found
   */
  @Transactional
  @PreAuthorize("isAuthenticated()")
  public void updateUser(AuthUser authUser, UpdateUserDto updateUserDto){
    Guard.requireNotNull(authUser, AuthException.invalidToken());
    log.debug("Updating user for user: userId={}", authUser.id());

    User user = findById(authUser.id()).orElseThrow(AuthException::invalidToken);

    userMapper.updateUserFromDto(updateUserDto, user);
    userRepository.save(user);

    log.info("User profile updated: userId={}", user.getId());
  }

  // ---------- Internal writes: for other services ----------

  /**
   * Saves a new user. The entity is saved as given, so any password on it
   * must already be hashed.
   *
   * @param user the user to save
   * @return the saved user
   */
  @Transactional
  public User createUser(@NotNull @Valid User user) {
    return userRepository.save(user);
  }

  /**
   * Replaces a user's password. Verifying the old password or reset token
   * is the caller's job.
   *
   * @param user the user to update
   * @param passwordHash the new password, already hashed
   */
  @Transactional
  public void updateUserPassword(@NotNull @Valid User user, @NotNull String passwordHash) {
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

  // ---------- Internal lookups: for other services ----------

  /** Returns the user with this id, or empty if there is none. */
  public Optional<User> findById(UUID userId) {
    return userRepository.findById(userId);
  }

  /** @throws AppException if no user has this id */
  public User getById(@NotNull UUID userId) {
    return userRepository.findById(userId).orElseThrow(UserException::notFound);
  }

  /** Returns the user with this email, or empty if there is none. */
  public Optional<User> findByEmail(@NotNull String email) {
    return userRepository.findByEmail(email);
  }

  /** @throws AppException if no user has this email */
  public User getByEmail(@NotNull String email) {
    return userRepository.findByEmail(email).orElseThrow(UserException::notFound);
  }

  /**
   * Returns the users matching the given ids. Ids with no user are skipped,
   * and the result may not be in the same order as the ids.
   *
   * @param userIds the ids of the users to get
   */
  public List<User> getAllUsersById(List<UUID> userIds) {
    return userRepository.findAllById(userIds);
  }

  /**
   * Checks whether the user with this email has the tenant role.
   *
   * @throws AppException if no user has this email
   */
  public boolean isUserTenant(@NotBlank String email) {
    return getByEmail(email).getRole().equals(Role.TENANT);
  }

  /** Checks whether the username is already taken. */
  public boolean existsByUsername(@NotNull String username) {
    return userRepository.existsByUsername(username);
  }

  /** Checks whether an account with this email already exists. */
  public boolean existsByEmail(@NotNull String email) {
    return userRepository.existsByEmail(email);
  }
}