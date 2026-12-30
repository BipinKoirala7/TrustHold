package com.trusthold.shared.exception;

import org.springframework.http.HttpStatus;

public class PropertyException extends AppException {

  private PropertyException(HttpStatus status, String message) {
    super(status, message);
  }

  public static PropertyException notFound() {
    return new PropertyException(HttpStatus.NOT_FOUND, "Property chosen for lease doesn't exists");
  }

  public static PropertyException hasActiveLease() {
    return new PropertyException(HttpStatus.FORBIDDEN, "Property has an active lease and cannot be archived");
  }

  public static PropertyException cannotBeArchived() {
    return new PropertyException(HttpStatus.FORBIDDEN, "Property cannot be archived");
  }

  public static PropertyException tenantCannotCreate() {
    return new PropertyException(HttpStatus.UNAUTHORIZED, "Tenants are not allowed to create properties");
  }

  public static PropertyException archived() {
    return new PropertyException(HttpStatus.FORBIDDEN, "Property is archived and cannot be used for lease");
  }
}