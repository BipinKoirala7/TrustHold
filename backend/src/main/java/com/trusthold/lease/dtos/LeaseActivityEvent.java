package com.trusthold.lease.dtos;

import com.trusthold.lease.model.Activity;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

import java.util.UUID;

public record LeaseActivityEvent(
    @NotNull(message = "Lease is required")
    UUID leaseId,

    @NotNull(message = "Actor is required")
    UUID actorId,

    @NotNull(message = "Activity is required")
    Activity activity,

    @NotBlank(message = "Description is required")
    String description
) {
}
