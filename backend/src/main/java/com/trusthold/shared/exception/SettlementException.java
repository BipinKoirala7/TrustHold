package com.trusthold.shared.exception;

import org.springframework.http.HttpStatus;

public class SettlementException extends AppException {

  private SettlementException(HttpStatus status, String message) {
    super(status, message);
  }

  public static SettlementException proposalNotPending() {
    return new SettlementException(HttpStatus.CONFLICT, "This proposal is no longer open for agreement");
  }

  public static SettlementException proposalNotAgreed() {
    return new SettlementException(HttpStatus.CONFLICT, "Both parties must agree before a settlement is created");
  }

  public static SettlementException alreadyAgreedByParty() {
    return new SettlementException(HttpStatus.CONFLICT, "You have already agreed to this proposal");
  }

  public static SettlementException alreadyClosed() {
    return new SettlementException(HttpStatus.CONFLICT, "This settlement is already closed");
  }

  public static SettlementException notParty() {
    return new SettlementException(HttpStatus.FORBIDDEN, "You are not a party to this lease");
  }

  public static SettlementException cannotAgreeOwn() {
    return new SettlementException(HttpStatus.FORBIDDEN, "The proposer has already agreed; the other party must respond");
  }

  public static SettlementException amountsMismatch() {
    return new SettlementException(HttpStatus.UNPROCESSABLE_CONTENT, "Refund and deduction must add up to the deposit amount");
  }

  public static SettlementException depositNotHeld() {
    return new SettlementException(HttpStatus.CONFLICT, "No deposit is currently held for this lease");
  }
}