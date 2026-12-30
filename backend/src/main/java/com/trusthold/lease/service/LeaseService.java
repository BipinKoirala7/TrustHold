package com.trusthold.lease.service;

import com.trusthold.auth.model.AuthUser;
import com.trusthold.lease.dtos.*;
import com.trusthold.lease.model.Activity;
import com.trusthold.lease.model.DepositStatus;
import com.trusthold.lease.model.Lease;
import com.trusthold.lease.model.LeaseStatus;
import com.trusthold.lease.repository.LeaseRepository;
import com.trusthold.property.dtos.PropertySummaryDto;
import com.trusthold.property.model.Property;
import com.trusthold.property.service.PropertyMapper;
import com.trusthold.property.service.PropertyService;
import com.trusthold.shared.Guard;
import com.trusthold.shared.exception.AppException;
import com.trusthold.shared.exception.AuthException;
import com.trusthold.shared.exception.LeaseException;
import com.trusthold.shared.exception.PropertyException;
import com.trusthold.user.model.Role;
import com.trusthold.user.model.User;
import com.trusthold.user.service.UserLookup;
import com.trusthold.user.service.UserMapper;
import jakarta.validation.constraints.NotNull;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.context.ApplicationEventPublisher;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Objects;
import java.util.Optional;
import java.util.UUID;

@Service
@RequiredArgsConstructor
@Slf4j
public class LeaseService {

  private final LeaseInvitationService leaseInvitationService;
  private final ApplicationEventPublisher applicationEventPublisher;
  private final PropertyService propertyService;
  private final LeaseRepository leaseRepository;
  private final UserLookup userLookup;
  private final LeaseMapper leaseMapper;
  private final PropertyMapper propertyMapper;
  private final LeaseLookup leaseLookup;
  private final UserMapper userMapper;

  /**
   * Creates a new lease for the authenticated user.
   *
   * @param authUser authenticated user
   * @param createLeaseDto the lease details
   * @throws AppException if the tenant is not a tenant
   */
  @PreAuthorize("hasRole('LANDLORD')")
  @Transactional
  public void createLease(AuthUser authUser, CreateLeaseDto createLeaseDto) {
    Guard.requireNotNull(authUser, AuthException.unauthorized());
    log.info("Creating lease with data: {} for user: {}", createLeaseDto, authUser);

    Property property = propertyService.getPropertyById(createLeaseDto.propertyId());

    if(property.getIsArchived()){
      log.warn("Property with id {} is archived and cannot be used for lease", property.getId());
      throw PropertyException.archived();
    }

    if(leaseLookup.doesLeaseExistForProperty(createLeaseDto.propertyId())){
      log.warn("Lease already exists for property with id {}", createLeaseDto.propertyId());
      throw LeaseException.alreadyExistsForProperty();
    }

    Optional<User> tenant = userLookup.findByEmail(createLeaseDto.tenantEmail());

    if(tenant.isPresent() && !tenant.get().getRole().equals(Role.TENANT)){
      log.warn("User with given email is registered but is not a tenant");
      throw LeaseException.providedUserIsNotTenant();
    }

    Lease lease = leaseMapper.toLeaseEntity(createLeaseDto);
    lease.setLandlordId(authUser.id());
    Lease savedLease = leaseRepository.save(lease);

    User landlord = userLookup.getById(authUser.id());
    String landlordFullName = landlord.getFirstName() + " " + landlord.getLastName();
    leaseInvitationService.inviteTenant(landlordFullName, property, savedLease, createLeaseDto.tenantEmail());

    String description = "created the lease for the property " + property.getName();
    applicationEventPublisher.publishEvent(new LeaseActivityEvent(lease.getId(), authUser.id(), Activity.LEASE_CREATED, description));

    log.info("Lease created with id {}", lease.getId());
  }

  @PreAuthorize("isAuthenticated()")
  public List<LeaseSummaryDto> getLeases(AuthUser authUser){
    Guard.requireNotNull(authUser, AuthException.unauthorized());
    log.info("Getting leases for user={}", authUser.id());

    List<Lease> leases = getLeasesByUserType(authUser);
    return leases
        .stream()
        .map(lease -> {
          Property property = propertyService.getPropertyById(lease.getPropertyId());
          PropertySummaryDto propertySummary = propertyMapper.toPropertySummary(property);
          User tenant = Objects.isNull(lease.getTenantId()) ? null : userLookup.getById(lease.getTenantId());
          String tenantName = tenant == null ? null : tenant.getFirstName() + " " + tenant.getLastName();

          return new LeaseSummaryDto(lease, propertySummary, tenantName);
        })
        .toList();
  }


  @PreAuthorize("isAuthenticated()")
  public LeaseDetailDto getLeaseById(AuthUser authUser, UUID leaseId) {
    Guard.requireNotNull(authUser, AuthException.unauthorized());
    log.info("Getting lease details for user={} and lease={}", authUser.id(), leaseId);

    // Todo: Check if the user is authorized to view this lease (either landlord or tenant)
    // Todo: If the user is not the owner or member of the lease, throw an exception (e.g., AppException with appropriate error code)
    Lease lease = leaseLookup.findLeaseById(leaseId).orElseThrow(LeaseException::notFound);
    Property property = propertyService.getPropertyById(lease.getPropertyId());
    User landlord = userLookup.getById(lease.getLandlordId());
    User tenant = Objects.isNull(lease.getTenantId()) ? null : userLookup.getById(lease.getTenantId());
    PropertySummaryDto propertySummary = propertyMapper.toPropertySummary(property);

    return new LeaseDetailDto(
        lease,
        propertySummary,
        userMapper.userToUserSummaryDto(landlord),
        tenant == null ? null : userMapper.userToUserSummaryDto(tenant),
        resolveNextAction(lease, authUser.id())
    );
  }

  public List<Lease> getLeasesByUserType(AuthUser authUser){
    if(authUser.isLandlord()){
      return leaseRepository.findAllByLandlordId(authUser.id());
    } else {
      return leaseRepository.findAllByTenantId(authUser.id());
    }
  }

  @PreAuthorize("hasRole('TENANT')")
  public void addTenantToLease(@NotNull UUID leaseId, @NotNull UUID tenantId) {
    log.info("Adding tenant={} to lease={}", tenantId, leaseId);
    leaseRepository.updateTenantId(leaseId, tenantId);
  }

  public NextAction resolveNextAction(Lease lease, UUID viewerId) {
    boolean isLandlord = viewerId.equals(lease.getLandlordId());
    boolean isTenant = viewerId.equals(lease.getTenantId());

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
}
