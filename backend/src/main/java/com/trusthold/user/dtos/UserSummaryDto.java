package com.trusthold.user.dtos;

import com.trusthold.user.model.Role;

import java.util.UUID;

public record UserSummaryDto(
    UUID id,
    String firstName,
    String lastName,
    String username,
    String email,
    String phone,
    Role role
) {
}
