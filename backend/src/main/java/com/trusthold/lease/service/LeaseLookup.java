package com.trusthold.lease.service;

import com.trusthold.auth.model.AuthUser;
import com.trusthold.lease.model.Lease;
import com.trusthold.lease.repository.LeaseRepository;
import com.trusthold.shared.exception.LeaseException;
import jakarta.validation.constraints.NotNull;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;
import org.springframework.validation.annotation.Validated;

import java.util.List;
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
  
  public Optional<Lease> findLeaseByIdAndLandlordId(@NotNull UUID leaseId, @NotNull UUID userId) {
    return leaseRepository.findByIdAndLandlordId(leaseId, userId);
  }
  
  public Optional<Lease> findLeaseByIdAndTenantId(@NotNull UUID leaseId, @NotNull UUID userId) {
    return leaseRepository.findByIdAndTenantId(leaseId, userId);
  }

  public List<Lease> getLeasesByUserType(AuthUser authUser){
    if(authUser.isLandlord()){
      return leaseRepository.findAllByLandlordId(authUser.id());
    } else {
      return leaseRepository.findAllByTenantId(authUser.id());
    }
  }

  public boolean exists(@NotNull UUID leaseId){
    return leaseRepository.existsById(leaseId);
  }
  
  public boolean exists(@NotNull UUID leaseId, AuthUser authUser){
    if(authUser.isLandlord()){
      return leaseRepository.existsByIdAndLandlordId(leaseId, authUser.id());
    } else {
      return leaseRepository.existsByIdAndTenantId(leaseId, authUser.id());
    }
  }

  public boolean doesLeaseExistForProperty(@NotNull UUID propertyId) {
    return leaseRepository.existsByPropertyId(propertyId);
  }
}
