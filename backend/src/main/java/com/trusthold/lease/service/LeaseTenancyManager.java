package com.trusthold.lease.service;

import com.trusthold.lease.repository.LeaseRepository;
import jakarta.validation.constraints.NotNull;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.stereotype.Service;

import java.util.UUID;

@Service
@Slf4j
@RequiredArgsConstructor
public class LeaseTenancyManager {
  private final LeaseRepository leaseRepository;

  @PreAuthorize("hasRole('TENANT')")
  public void addTenantToLease(@NotNull UUID leaseId, @NotNull UUID tenantId) {
    log.info("Adding tenant={} to lease={}", tenantId, leaseId);
    leaseRepository.updateTenantId(leaseId, tenantId);
  }
}
