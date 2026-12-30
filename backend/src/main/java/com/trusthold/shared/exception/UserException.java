package com.trusthold.shared.exception;

import org.springframework.http.HttpStatus;

public class UserException extends AppException {

  private UserException(HttpStatus status, String message) {
    super(status, message);
  }

  public static UserException notFound() {
    return new UserException(HttpStatus.NOT_FOUND, "Account not found");
  }

  public static UserException deletionTokenInvalid() {
    return new UserException(HttpStatus.BAD_REQUEST, "This deletion link is invalid or has already been used.");
  }

  public static UserException deletionTokenExpired() {
    return new UserException(HttpStatus.GONE, "This deletion link has expired. Please request a new one.");
  }

  public static UserException deletionBlockedByActiveLease() {
    return new UserException(HttpStatus.CONFLICT, "You can't delete your account while you have unsettled leases.");
  }
}