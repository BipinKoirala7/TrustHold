package com.trusthold.lease.service;

import com.trusthold.lease.model.Lease;
import com.trusthold.lease.repository.LeaseRepository;
import com.trusthold.shared.exception.AppException;
import com.trusthold.shared.exception.LeaseException;
import jakarta.validation.constraints.NotNull;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;
import org.springframework.validation.annotation.Validated;

import java.util.Optional;
import java.util.UUID;

@Component
@RequiredArgsConstructor
@Validated
public class LeaseLookup {

  private final LeaseRepository leaseRepository;

  public Optional<Lease> findLeaseById(@NotNull UUID leaseId) {
    return leaseRepository.findById(leaseId);
  }
  
  public Lease getLeaseById(@NotNull UUID leaseId) {
    return leaseRepository.findById(leaseId)
        .orElseThrow(LeaseException::notFound);
  }

  public boolean exists(@NotNull UUID leaseId){
    return leaseRepository.existsById(leaseId);
  }

  public boolean doesLeaseExistForProperty(@NotNull UUID propertyId) {
    return leaseRepository.existsByPropertyId(propertyId);
  }
}
