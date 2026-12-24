package com.trusthold.user.service;

import com.trusthold.shared.exception.AppException;
import com.trusthold.shared.exception.UserException;
import com.trusthold.user.model.Role;
import com.trusthold.user.model.User;
import com.trusthold.user.repository.UserRepository;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.validation.annotation.Validated;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Service
@RequiredArgsConstructor
@Validated
public class UserLookup {
  private final UserRepository userRepository;

  public Optional<User> findById(UUID userId) {
    return userRepository.findById(userId);
  }

  /** @throws AppException if no user has this id */
  public User getById(@NotNull UUID userId) {
    return userRepository.findById(userId).orElseThrow(() -> new AppException(UserException.USER_NOT_FOUND));
  }

  public Optional<User> findByEmail(@NotNull String email) {
    return userRepository.findByEmail(email);
  }

  /** @throws AppException if no user has this email */
  public User getByEmail(@NotNull String email) {
    return userRepository.findByEmail(email).orElseThrow(() -> new AppException(UserException.USER_NOT_FOUND));
  }

  public List<User> getAllUsersById(List<UUID> userIds) {
    return userRepository.findAllById(userIds);
  }

  public boolean isUserTenant(@NotBlank String email) {
    return getByEmail(email).getRole().equals(Role.TENANT);
  }

  public boolean existsByUsername(@NotNull String username) {
    return userRepository.existsByUsername(username);
  }

  public boolean existsByEmail(@NotNull String email) {
    return userRepository.existsByEmail(email);
  }
}
