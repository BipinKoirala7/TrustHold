package com.trusthold.lease.dtos;

import com.trusthold.lease.model.Lease;
import com.trusthold.property.dtos.PropertySummaryDto;
import com.trusthold.user.dtos.PublicUserDto;

import java.util.UUID;

public record LeaseDetailDto(
    UUID id,
    PropertySummaryDto property,
    PublicUserDto landlord,
    PublicUserDto tenant,
    String monthlyRent,
    String depositAmount,
    String startDate,
    String endDate,
    String status,
    String movedInAt,
    String moveOutInitiatedAt,
    String movedOutInitiatedBy,
    String movedOutAt,
    boolean settled,
    String createdAt,
    String updatedAt
) {

  public LeaseDetailDto(Lease lease, PropertySummaryDto property, PublicUserDto landlord, PublicUserDto tenant) {
    this(
        lease.getId(),
        property,
        landlord,
        tenant,
        lease.getMonthlyRent().toString(),
        lease.getDepositAmount().toString(),
        lease.getStartDate().toString(),
        lease.getEndDate() != null ? lease.getEndDate().toString() : null,
        lease.getStatus().name(),
        lease.getMovedInAt() != null ? lease.getMovedInAt().toString() : null,
        lease.getMoveOutInitiatedAt() != null ? lease.getMoveOutInitiatedAt().toString() : null,
        lease.getMoveOutInitiatedBy() != null ? lease.getMoveOutInitiatedBy().toString() : null,
        lease.getMovedOutAt() != null ? lease.getMovedOutAt().toString() : null,
        lease.isSettled(),
        lease.getCreatedAt().toString(),
        lease.getUpdatedAt().toString()
    );
  }
}
