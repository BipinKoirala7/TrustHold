package com.trusthold.shared.exception;

import org.springframework.http.HttpStatus;

public class AuthException extends AppException {

  private AuthException(HttpStatus status, String message) {
    super(status, message);
  }

  public static AuthException unauthorized() {
    return new AuthException(HttpStatus.UNAUTHORIZED, "Please Log in");
  }

  public static AuthException forbidden() {
    return new AuthException(HttpStatus.FORBIDDEN, "You are not allowed to access this resource");
  }

  public static AuthException expiredPasswordResetToken() {
    return new AuthException(HttpStatus.BAD_REQUEST, "Password reset token has expired");
  }

  public static AuthException invalidPasswordResetToken() {
    return new AuthException(HttpStatus.BAD_REQUEST, "Password reset token is invalid");
  }

  public static AuthException emailAlreadyExists() {
    return new AuthException(HttpStatus.CONFLICT, "Email is already registered");
  }

  public static AuthException usernameAlreadyExists() {
    return new AuthException(HttpStatus.CONFLICT, "Username is already taken");
  }

  public static AuthException invalidCredentials() {
    return new AuthException(HttpStatus.UNAUTHORIZED, "Invalid credentials");
  }

  public static AuthException invalidRoleForRegistration() {
    return new AuthException(HttpStatus.BAD_REQUEST, "Role not allowed for registration");
  }

  public static AuthException invalidToken() {
    return new AuthException(HttpStatus.UNAUTHORIZED, "Please Log in");
  }
}