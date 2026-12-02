package com.trusthold.lease.dtos;

public record LeaseActivityDto(
    String actorName,
    String actorRole,
    String activity,
    String description,
    String createdAt
) {
}
