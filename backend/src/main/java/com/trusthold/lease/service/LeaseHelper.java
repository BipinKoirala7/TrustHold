package com.trusthold.lease.service;

import com.trusthold.lease.dtos.NextAction;
import com.trusthold.lease.model.DepositStatus;
import com.trusthold.lease.model.Lease;
import com.trusthold.lease.model.LeaseStatus;
import com.trusthold.lease.repository.LeaseRepository;
import com.trusthold.shared.exception.AppException;
import com.trusthold.shared.exception.LeaseException;
import jakarta.validation.constraints.NotNull;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.stereotype.Component;
import org.springframework.validation.annotation.Validated;

import java.util.UUID;

@Component
@RequiredArgsConstructor
@Validated
@Slf4j
public class LeaseHelper {

  private final LeaseRepository leaseRepository;

  @PreAuthorize("hasRole('TENANT')")
  public void addTenantToLease(@NotNull UUID leaseId, @NotNull UUID tenantId) {
    log.info("Adding tenant={} to lease={}", tenantId, leaseId);
    leaseRepository.updateTenantId(leaseId, tenantId);
  }

  public NextAction resolveNextAction(Lease lease, UUID viewerId) {
    boolean isLandlord = viewerId.equals(lease.getLandlordId());
    boolean isTenant = viewerId.equals(lease.getTenantId());

    // Later stages need photo upload and settlement, which aren't built yet
    if (lease.getStatus() != LeaseStatus.PENDING_MOVE_IN || (!isLandlord && !isTenant)) {
      return null;
    }

    if (lease.getTenantId() == null) {
      return NextAction.WAIT_FOR_TENANT;
    }

    if (lease.getDepositStatus() == DepositStatus.UNPAID) {
      return isTenant ? NextAction.PAY_DEPOSIT : NextAction.WAIT_FOR_DEPOSIT;
    }

    return null;
  }

  public Lease getLeaseById(@NotNull UUID leaseId) {
    log.info("Fetching lease by id={}", leaseId);
    return leaseRepository.findById(leaseId)
        .orElseThrow(() -> new AppException(LeaseException.LEASE_NOT_FOUND));
  }

  public boolean doesLeaseExistForProperty(@NotNull UUID propertyId) {
    log.info("Checking if lease exists for property={}", propertyId);
    return leaseRepository.existsByPropertyId(propertyId);
  }
}
