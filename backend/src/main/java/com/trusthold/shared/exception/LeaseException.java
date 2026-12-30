package com.trusthold.shared.exception;

import org.springframework.http.HttpStatus;

public class LeaseException extends AppException {

  private LeaseException(HttpStatus status, String message) {
    super(status, message);
  }

  public static LeaseException notLeaseOwner() {
    return new LeaseException(HttpStatus.FORBIDDEN, "You are not the owner of this lease");
  }
  
  public static LeaseException tenantCannotCreate() {
    return new LeaseException(HttpStatus.UNAUTHORIZED, "Tenants are not allowed to create leases");
  }

  public static LeaseException providedUserIsNotTenant() {
    return new LeaseException(HttpStatus.FORBIDDEN, "Provided tenant is not a tenant");
  }

  public static LeaseException alreadyExistsForProperty() {
    return new LeaseException(HttpStatus.CONFLICT, "This property already has a lease. A property can only have one lease at a time");
  }

  public static LeaseException alreadyExistsForTenant() {
    return new LeaseException(HttpStatus.CONFLICT, "A tenant cannot have more than one lease for the same property");
  }

  public static LeaseException invitationFailed() {
    return new LeaseException(HttpStatus.BAD_REQUEST, "We could not reach the tenant with the provided email. Please check the email address and try again.");
  }

  public static LeaseException invitationNotFound() {
    return new LeaseException(HttpStatus.NOT_FOUND, "Lease invitation is not found or has expired. Please request a new invitation from the landlord.");
  }

  public static LeaseException invitationEmailMismatch() {
    return new LeaseException(HttpStatus.CONFLICT, "The email address provided does not match the one associated with the lease invitation.");
  }

  public static LeaseException notFound() {
    return new LeaseException(HttpStatus.NOT_FOUND, "Lease does not exist");
  }

  public static LeaseException notMovedOut() {
    return new LeaseException(HttpStatus.CONFLICT, "Settlement can only be proposed after move-out is complete");
  }

  public static LeaseException notAgreed() {
    return new LeaseException(HttpStatus.CONFLICT, "The lease has no agreed settlement to close");
  }

  public static LeaseException alreadySettled() {
    return new LeaseException(HttpStatus.CONFLICT, "This lease is already settled and locked");
  }
}