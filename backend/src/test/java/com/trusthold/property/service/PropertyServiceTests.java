package com.trusthold.property.service;

import com.trusthold.auth.model.AuthUser;
import com.trusthold.lease.service.LeaseLookup;
import com.trusthold.property.dtos.CreatePropertyDto;
import com.trusthold.property.dtos.PropertyDetailsDto;
import com.trusthold.property.model.Property;
import com.trusthold.property.model.PropertyType;
import com.trusthold.property.repository.PropertyRepository;
import com.trusthold.shared.exception.AuthException;
import com.trusthold.shared.exception.PropertyException;
import com.trusthold.shared.exception.AppException;
import com.trusthold.user.model.Role;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InOrder;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.List;
import java.util.Optional;
import java.util.UUID;
import java.time.Instant;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class PropertyServiceTests {

  @InjectMocks
  private PropertyService propertyService;

  @Mock
  private PropertyRepository propertyRepository;

  @Mock
  private PropertyMapper propertyMapper;

  @Mock
  private LeaseLookup leaseLookup;

  @Mock
  private CreatePropertyDto createPropertyDto;

  @Mock
  private Property property;

  private AuthUser landlordUser;
  private UUID landlordId;
  private UUID propertyId;

  @BeforeEach
  void setUp() {
    landlordId = UUID.randomUUID();
    propertyId = UUID.randomUUID();

    landlordUser = new AuthUser(landlordId, "dummy-token", Role.LANDLORD);
  }

  @Nested
  class CreatePropertyTests {

    @Test
    void shouldThrowUnauthorized_whenAuthUserIsNull() {
      assertThatThrownBy(() -> propertyService.createProperty(null, createPropertyDto))
          .isInstanceOf(AppException.class)
          .hasFieldOrPropertyWithValue("status", AuthException.unauthorized().getStatus())
          .hasMessage(AuthException.unauthorized().getMessage());

      verifyNoInteractions(propertyMapper, propertyRepository);
    }

    @Test
    void shouldPropagateException_whenSaveFails() {
      when(propertyMapper.toPropertyEntity(createPropertyDto)).thenReturn(property);
      when(propertyRepository.save(property))
          .thenThrow(new RuntimeException("Database connection failed"));

      assertThatThrownBy(() -> propertyService.createProperty(landlordUser, createPropertyDto))
          .isInstanceOf(RuntimeException.class)
          .hasMessageContaining("Database connection failed");

      verify(propertyRepository).save(property);
    }

    @Test
    void shouldMapAssignLandlordAndSave_inOrder() {
      when(propertyMapper.toPropertyEntity(createPropertyDto)).thenReturn(property);

      propertyService.createProperty(landlordUser, createPropertyDto);

      InOrder inOrder = inOrder(propertyMapper, property, propertyRepository);
      inOrder.verify(propertyMapper).toPropertyEntity(createPropertyDto);
      inOrder.verify(property).setLandlordId(landlordId);
      inOrder.verify(propertyRepository).save(property);
    }
  }

  @Nested
  class GetAllPropertiesTests {

    @Test
    void shouldThrowUnauthorized_whenAuthUserIsNull() {
      assertThatThrownBy(() -> propertyService.getAllProperties(null))
          .isInstanceOf(AppException.class)
          .hasFieldOrPropertyWithValue("status", AuthException.unauthorized().getStatus())
          .hasMessage(AuthException.unauthorized().getMessage());

      verifyNoInteractions(propertyRepository);
    }

    @Test
    void shouldReturnPropertiesOwnedByLandlord() {
      Instant timestamp = Instant.parse("2024-01-01T00:00:00Z");
      when(property.getId()).thenReturn(propertyId);
      when(property.getLandlordId()).thenReturn(landlordId);
      when(property.getName()).thenReturn("Sunrise Apartment");
      when(property.getType()).thenReturn(PropertyType.values()[0]);
      when(property.getAddressLine()).thenReturn("Lakeside Road");
      when(property.getCity()).thenReturn("Pokhara");
      when(property.getDescription()).thenReturn("Apartment near the lake");
      when(property.getIsArchived()).thenReturn(false);
      when(property.getCreatedAt()).thenReturn(timestamp);
      when(property.getUpdatedAt()).thenReturn(timestamp);
      when(leaseLookup.doesLeaseExistForProperty(propertyId)).thenReturn(false);
      when(propertyRepository.findByLandlordIdAndIsArchivedFalse(landlordId)).thenReturn(List.of(property));

      List<PropertyDetailsDto> result = propertyService.getAllProperties(landlordUser);

      assertThat(result).containsExactly(new PropertyDetailsDto(property, false));
    }

    @Test
    void shouldReturnEmptyList_whenLandlordHasNoProperties() {
      when(propertyRepository.findByLandlordIdAndIsArchivedFalse(landlordId)).thenReturn(List.of());

      assertThat(propertyService.getAllProperties(landlordUser)).isEmpty();
    }
  }

  @Nested
  class GetPropertyInfoTests {

    @Test
    void shouldThrowUnauthorized_whenAuthUserIsNull() {
      assertThatThrownBy(() -> propertyService.getProperty(null, propertyId))
          .isInstanceOf(AppException.class)
          .hasFieldOrPropertyWithValue("status", AuthException.unauthorized().getStatus())
          .hasMessage(AuthException.unauthorized().getMessage());

      verifyNoInteractions(propertyRepository);
    }

    @Test
    void shouldReturnProperty_whenOwnedByLandlord() {
      when(propertyRepository.findByIdAndLandlordId(propertyId, landlordId))
          .thenReturn(Optional.of(property));

      Property result = propertyService.getProperty(landlordUser, propertyId);

      assertThat(result).isSameAs(property);
    }

    @Test
    void shouldThrowPropertyNotFound_whenPropertyDoesNotExistOrBelongsToAnotherLandlord() {
      when(propertyRepository.findByIdAndLandlordId(propertyId, landlordId))
          .thenReturn(Optional.empty());

      assertThatThrownBy(() -> propertyService.getProperty(landlordUser, propertyId))
          .isInstanceOf(AppException.class)
          .hasFieldOrPropertyWithValue("status", PropertyException.notFound().getStatus())
          .hasMessage(PropertyException.notFound().getMessage());
    }
  }

  @Nested
  class ArchivePropertyTests {

    @Test
    void shouldThrowUnauthorized_whenAuthUserIsNull() {
      assertThatThrownBy(() -> propertyService.archiveProperty(null, propertyId))
          .isInstanceOf(AppException.class)
          .hasFieldOrPropertyWithValue("status", AuthException.unauthorized().getStatus())
          .hasMessage(AuthException.unauthorized().getMessage());

      verifyNoInteractions(propertyRepository);
    }

    @Test
    void shouldThrowPropertyNotFound_whenPropertyDoesNotExistOrBelongsToAnotherLandlord() {
      when(propertyRepository.findByIdAndLandlordId(propertyId, landlordId))
          .thenReturn(Optional.empty());

      assertThatThrownBy(() -> propertyService.archiveProperty(landlordUser, propertyId))
          .isInstanceOf(AppException.class)
          .hasFieldOrPropertyWithValue("status", PropertyException.notFound().getStatus())
          .hasMessage(PropertyException.notFound().getMessage());

      verify(propertyRepository, never()).save(any());
    }

    @Test
    void shouldThrowCannotBeArchived_whenPropertyIsAlreadyArchived() {
      when(propertyRepository.findByIdAndLandlordId(propertyId, landlordId))
          .thenReturn(Optional.of(property));
      when(property.getIsArchived()).thenReturn(true);

      assertThatThrownBy(() -> propertyService.archiveProperty(landlordUser, propertyId))
          .isInstanceOf(AppException.class)
          .hasFieldOrPropertyWithValue("status", PropertyException.cannotBeArchived().getStatus())
          .hasMessage(PropertyException.cannotBeArchived().getMessage());

      verify(property, never()).setIsArchived(anyBoolean());
      verify(propertyRepository, never()).save(any());
    }

    @Test
    void shouldMarkArchivedAndSave_whenPropertyIsActive() {
      when(propertyRepository.findByIdAndLandlordId(propertyId, landlordId))
          .thenReturn(Optional.of(property));
      when(property.getIsArchived()).thenReturn(false);

      propertyService.archiveProperty(landlordUser, propertyId);

      InOrder inOrder = inOrder(property, propertyRepository);
      inOrder.verify(property).setIsArchived(true);
      inOrder.verify(propertyRepository).save(property);
    }

    @Test
    void shouldPropagateException_whenSaveFails() {
      when(propertyRepository.findByIdAndLandlordId(propertyId, landlordId))
          .thenReturn(Optional.of(property));
      when(property.getIsArchived()).thenReturn(false);
      when(propertyRepository.save(property))
          .thenThrow(new RuntimeException("Database connection failed"));

      assertThatThrownBy(() -> propertyService.archiveProperty(landlordUser, propertyId))
          .isInstanceOf(RuntimeException.class)
          .hasMessageContaining("Database connection failed");
    }
  }

  @Nested
  class GetPropertyByIdTests {

    @Test
    void shouldReturnProperty_whenPropertyExists() {
      when(propertyRepository.findById(propertyId)).thenReturn(Optional.of(property));

      Property result = propertyService.getPropertyById(propertyId);

      assertThat(result).isSameAs(property);
    }

    @Test
    void shouldThrowPropertyNotFound_whenPropertyDoesNotExist() {
      when(propertyRepository.findById(propertyId)).thenReturn(Optional.empty());

      assertThatThrownBy(() -> propertyService.getPropertyById(propertyId))
          .isInstanceOf(AppException.class)
          .hasFieldOrPropertyWithValue("status", PropertyException.notFound().getStatus())
          .hasMessage(PropertyException.notFound().getMessage());
    }
  }

  @Nested
  class ExistsTests {

    @Test
    void shouldReturnTrue_whenPropertyExists() {
      when(propertyRepository.existsById(propertyId)).thenReturn(true);

      assertThat(propertyService.exists(propertyId)).isTrue();
    }

    @Test
    void shouldReturnFalse_whenPropertyDoesNotExist() {
      when(propertyRepository.existsById(propertyId)).thenReturn(false);

      assertThat(propertyService.exists(propertyId)).isFalse();
    }
  }
}