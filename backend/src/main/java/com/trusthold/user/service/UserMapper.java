package com.trusthold.user.service;

import com.trusthold.auth.dtos.RegisterOAuthUserDto;
import com.trusthold.auth.dtos.RegisterUserDto;
import com.trusthold.user.dtos.PublicUserDto;
import com.trusthold.user.dtos.UpdateUserDto;
import com.trusthold.user.dtos.UserSummaryDto;
import com.trusthold.user.model.User;
import org.mapstruct.*;

@Mapper(componentModel = "spring")
public interface UserMapper {

  @Mapping(target = "role", source = "registrationRole")
  @Mapping(target = "email", source = "email", qualifiedByName = "lowerCaseEmail")
  User createUserDtoToUser(RegisterUserDto registerUserDto);

  @Mapping(target = "role", source = "registrationRole")
  @Mapping(target = "email", source = "email", qualifiedByName = "lowerCaseEmail")
  User createOAuthUserDtoToUser(RegisterOAuthUserDto registerOAuthUserDto);

  PublicUserDto userToPublicUserDto(User user);
  UserSummaryDto userToUserSummaryDto(User user);

  @BeanMapping(nullValuePropertyMappingStrategy = NullValuePropertyMappingStrategy.IGNORE)
  void updateUserFromDto(UpdateUserDto updateUserDto, @MappingTarget User user);

  @Named("lowerCaseEmail")
  default String lowerCaseEmail(String email) {
    return email == null ? null : email.trim().toLowerCase();
  }
}
