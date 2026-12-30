package com.trusthold.shared.controller;

import com.trusthold.auth.model.AuthUser;
import com.trusthold.shared.exception.AuthException;
import com.trusthold.shared.exception.LeaseException;
import com.trusthold.shared.exception.PropertyException;
import com.trusthold.shared.exception.SettlementException;
import com.trusthold.shared.exception.UserException;
import com.trusthold.shared.exception.AppException;
import com.trusthold.lease.service.LeaseActivityService;
import com.trusthold.user.controller.UserController;
import com.trusthold.user.dtos.UpdateUserDto;
import com.trusthold.user.model.Role;
import com.trusthold.user.service.UserService;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.MethodSource;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.boot.webmvc.test.autoconfigure.WebMvcTest;
import org.springframework.http.MediaType;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.test.context.bean.override.mockito.MockitoBean;

import java.util.List;
import java.util.UUID;
import java.util.stream.Stream;

import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.doThrow;
import static org.mockito.Mockito.verifyNoInteractions;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@WebMvcTest(UserController.class)
@AutoConfigureMockMvc(addFilters = false)
public class GlobalExceptionControllerTest extends ControllerTestSupport {

  @MockitoBean
  private UserService userService;

  @MockitoBean
  private LeaseActivityService leaseActivityService;

  private UpdateUserDto sampleUpdateUserDto;
  private AuthUser sampleAuthUser;

  @BeforeEach
  void setUp() {
    sampleAuthUser = new AuthUser(UUID.randomUUID(), "some-access-token", Role.TENANT);
    sampleUpdateUserDto = new UpdateUserDto("some-name", "some-email", "blah_123", "+56");

    SecurityContextHolder.getContext().setAuthentication(
        new UsernamePasswordAuthenticationToken(sampleAuthUser, null, List.of()));
  }

  @AfterEach
  void tearDown() {
    SecurityContextHolder.clearContext();
  }

  private static final String BASE_URL = "/user";

  @Test
  void shouldReturnMalformedRequest_whenBodyIsMalformedJson() throws Exception {
    // Act & Assert
    mockMvc.perform(put(BASE_URL)
            .contentType(MediaType.APPLICATION_JSON)
            .content("{ not-json"))
        .andExpect(status().isBadRequest())
        .andExpect(jsonPath("$.error.message").value("Please send a valid information"));

    verifyNoInteractions(userService);
  }

  @Test
  void shouldReturnUnsupportedMediaType_whenContentTypeIsNotJson() throws Exception {
    // Act & Assert
    mockMvc.perform(put(BASE_URL)
            .contentType(MediaType.TEXT_PLAIN))
        .andExpect(status().isUnsupportedMediaType())
        .andExpect(jsonPath("$.error.message").value("Content type not supported"));

    verifyNoInteractions(userService);
  }

  @ParameterizedTest
  @MethodSource("allAppExceptions")
  void shouldReturnStatusAndMessage_whenServiceThrowsAppException(AppException appException) throws Exception {
    // Arrange
    doThrow(appException)
        .when(userService).updateUser(eq(sampleAuthUser), eq(sampleUpdateUserDto));

    // Act & Assert
    mockMvc.perform(put(BASE_URL)
            .contentType(MediaType.APPLICATION_JSON)
            .content(objectMapper.writeValueAsString(sampleUpdateUserDto)))
        .andExpect(status().is(appException.getStatus().value()))
        .andExpect(jsonPath("$.error.message").value(appException.getMessage()));
  }

  static Stream<AppException> allAppExceptions() {
    return Stream.of(
        AuthException.unauthorized(),
        AuthException.forbidden(),
        AuthException.expiredPasswordResetToken(),
        AuthException.invalidPasswordResetToken(),
        AuthException.emailAlreadyExists(),
        AuthException.usernameAlreadyExists(),
        AuthException.invalidCredentials(),
        AuthException.invalidRoleForRegistration(),
        AuthException.invalidToken(),
        UserException.notFound(),
        UserException.deletionTokenInvalid(),
        UserException.deletionTokenExpired(),
        UserException.deletionBlockedByActiveLease(),
        LeaseException.tenantCannotCreate(),
        LeaseException.providedUserIsNotTenant(),
        LeaseException.alreadyExistsForProperty(),
        LeaseException.alreadyExistsForTenant(),
        LeaseException.invitationFailed(),
        LeaseException.invitationNotFound(),
        LeaseException.invitationEmailMismatch(),
        LeaseException.notFound(),
        LeaseException.notMovedOut(),
        LeaseException.notAgreed(),
        LeaseException.alreadySettled(),
        PropertyException.notFound(),
        PropertyException.hasActiveLease(),
        PropertyException.cannotBeArchived(),
        PropertyException.tenantCannotCreate(),
        PropertyException.archived(),
        SettlementException.proposalNotPending(),
        SettlementException.proposalNotAgreed(),
        SettlementException.alreadyAgreedByParty(),
        SettlementException.alreadyClosed(),
        SettlementException.notParty(),
        SettlementException.cannotAgreeOwn(),
        SettlementException.amountsMismatch(),
        SettlementException.depositNotHeld()
    );
  }

  @Test
  void shouldReturnInternalServerError_whenServiceThrowsUnexpectedException() throws Exception {
    // Arrange
    doThrow(new RuntimeException("Database connection failed"))
        .when(userService).updateUser(eq(sampleAuthUser), eq(sampleUpdateUserDto));

    // Act & Assert
    mockMvc.perform(put(BASE_URL)
            .contentType(MediaType.APPLICATION_JSON)
            .content(objectMapper.writeValueAsString(sampleUpdateUserDto)))
        .andExpect(status().isInternalServerError())
        .andExpect(jsonPath("$.error.message").value(
            "An unexpected error occurred. Please try again later."));
  }
}
