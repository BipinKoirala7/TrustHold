package com.trusthold.lease.service;

import com.trusthold.auth.model.AuthUser;
import com.trusthold.lease.dtos.LeaseActivityDto;
import com.trusthold.lease.dtos.LeaseActivityEvent;
import com.trusthold.lease.model.Lease;
import com.trusthold.lease.model.LeaseActivity;
import com.trusthold.lease.repository.LeaseActivityRepository;
import com.trusthold.shared.Guard;
import com.trusthold.shared.exception.AppException;
import com.trusthold.shared.exception.AuthException;
import com.trusthold.shared.exception.LeaseException;
import com.trusthold.user.model.User;
import com.trusthold.user.service.UserLookup;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotNull;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.scheduling.annotation.Async;
import org.springframework.scheduling.annotation.EnableAsync;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.stereotype.Service;
import org.springframework.validation.annotation.Validated;

import java.util.List;
import java.util.Map;
import java.util.UUID;
import java.util.function.Function;
import java.util.stream.Collectors;

@Service
@EnableAsync
@Validated
@RequiredArgsConstructor
@Slf4j
public class LeaseActivityService {

  private final LeaseActivityRepository leaseActivityRepository;
  private final LeaseActivityMapper leaseActivityMapper;
  private final LeaseLookup leaseLookup;
  private final LeaseService leaseService;
  private final UserLookup userLookup;

  /**
   * Creates a lease activity and saves it to the DB.
   * This method is called from an event listener.
   *
   * @param leaseActivityEvent the lease activity event
   */
  @Async
  public void createLeaseActivity(@NotNull @Valid LeaseActivityEvent leaseActivityEvent){
    log.debug("Creating lease activity");
    leaseActivityRepository.save(leaseActivityMapper.toEntity(leaseActivityEvent));
  }

  @PreAuthorize("isAuthenticated()")
  public List<LeaseActivityDto> getLeaseActivity(AuthUser authUser, @NotNull UUID leaseId){
    log.debug("Getting lease activity for lease={}", leaseId);

    if(!leaseLookup.exists(leaseId)){
      log.warn("Lease with id={} does not exist", leaseId);
      throw LeaseException.notFound();
    }

    List<LeaseActivity> activities = leaseActivityRepository.findByLeaseIdOrderByCreatedAtDesc(leaseId);

    return activities.stream()
        .map(a -> {
          User actor = userLookup.getById(a.getActorId());
          return leaseActivityMapper.toActivityDto(a, subject(actor, authUser.id()), actor.getRole().name());
        })
        .toList();
  }

  @PreAuthorize("isAuthenticated()")
  public List<LeaseActivity> getRecentActivity(AuthUser authUser){
    Guard.requireNotNull(authUser, AuthException.unauthorized());
    log.debug("Getting recent activity for user={}", authUser.id());

    List<Lease> leases = leaseService.getLeasesByUserType(authUser);

    List<LeaseActivity> activities = leaseActivityRepository.findTop5ByLeaseIdInOrderByCreatedAtDesc(leases.stream().map(Lease::getId).collect(Collectors.toList()));
    Map<UUID, User> actors = userLookup
        .getAllUsersById(activities.stream().map(LeaseActivity::getActorId).distinct().toList())
        .stream()
        .collect(Collectors.toMap(User::getId, Function.identity()));

    return activities.stream()
        .peek(a -> a.setDescription(subject(actors.get(a.getActorId()), authUser.id()) + " " + a.getDescription()))
        .toList();
  }

  private String subject(User actor, UUID currentUserId) {
    if (actor.getId().equals(currentUserId)) {
      return "You";
    }
    String role = switch (actor.getRole()) {
      case TENANT -> "Tenant";
      case LANDLORD -> "Landlord";
      case ADMIN -> "Admin";
    };
    return role + " " + actor.getFirstName() + " " + actor.getLastName();
  }
}
