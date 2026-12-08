package com.trusthold.user.controller;

import com.trusthold.auth.model.AuthUser;
import com.trusthold.lease.service.LeaseActivityService;
import com.trusthold.shared.dtos.ApiResponse;
import com.trusthold.user.service.UserService;
import com.trusthold.user.dtos.PublicUserDto;
import com.trusthold.user.dtos.UpdateUserDto;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("user")
@RequiredArgsConstructor
@Validated
public class UserController {
  private final UserService userService;
  private final LeaseActivityService leaseActivityService;

  @GetMapping("me")
  @ResponseStatus(HttpStatus.OK)
  public ApiResponse<PublicUserDto> getAuthenticatedUser(@AuthenticationPrincipal AuthUser authUser){
    return ApiResponse.success(userService.getAuthenticatedUser(authUser));
  }

  @PutMapping
  @ResponseStatus(HttpStatus.OK)
  public ApiResponse<Void> updateUser(@AuthenticationPrincipal AuthUser authUser, @RequestBody @Valid UpdateUserDto updateUserDto){
    userService.updateUser(authUser, updateUserDto);
    return ApiResponse.success();
  }

  @GetMapping("recent-activity")
  public ApiResponse<Object> getRecentActivity(@AuthenticationPrincipal AuthUser authUser) {
    return ApiResponse.success(leaseActivityService.getRecentActivity(authUser));
  }
}
