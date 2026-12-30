package com.trusthold.settlement.service;

import com.trusthold.lease.model.Lease;
import com.trusthold.lease.model.LeaseStatus;
import com.trusthold.settlement.dto.CreateSettlementProposalRequest;
import com.trusthold.settlement.model.Proposal;
import com.trusthold.settlement.model.ProposalStatus;
import com.trusthold.settlement.model.Settlement;
import com.trusthold.shared.exception.AppException;
import com.trusthold.shared.exception.LeaseException;
import com.trusthold.shared.exception.SettlementException;
import org.springframework.stereotype.Component;

import java.util.UUID;

@Component
public class SettlementGuard {

  public void requireParty(Lease lease, UUID userId) {
    if (!userId.equals(lease.getTenantId()) && !userId.equals(lease.getLandlordId())) {
      throw SettlementException.notParty();
    }
  }

  public void validateCreate(Lease lease, UUID userId, CreateSettlementProposalRequest req) {
    requireParty(lease, userId);
    if (lease.isSettled()) throw LeaseException.alreadySettled();
    if (lease.getStatus() != LeaseStatus.MOVED_OUT) throw LeaseException.notMovedOut();
    if (lease.getDepositAmount() == null || lease.getDepositAmount().signum() <= 0) {
      throw SettlementException.depositNotHeld();
    }
    if (req.refundToTenant().add(req.deductionAmount()).compareTo(lease.getDepositAmount()) != 0) {
      throw SettlementException.amountsMismatch();
    }
  }

  public void validateAgree(Lease lease, Proposal proposal, UUID userId) {
    requireParty(lease, userId);
    if (!proposal.getLeaseId().equals(lease.getId())) {
      throw SettlementException.notParty();
    }
    if (proposal.getStatus() != ProposalStatus.PENDING) {
      throw SettlementException.proposalNotPending();
    }
    boolean isTenant = userId.equals(lease.getTenantId());
    boolean alreadyAgreed = isTenant ? proposal.getTenantAgreedAt() != null
        : proposal.getLandlordAgreedAt() != null;
    if (alreadyAgreed) throw SettlementException.alreadyAgreedByParty();
  }

  public void validateClose(Lease lease, Settlement settlement) {
    if (lease.getStatus() != LeaseStatus.SETTLEMENT_AGREED) throw LeaseException.notAgreed();
    if (settlement.getClosedAt() != null) throw SettlementException.alreadyClosed();
  }
}