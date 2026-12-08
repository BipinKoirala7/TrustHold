package com.trusthold.lease.service;

import com.trusthold.lease.dtos.LeaseActivityDto;
import com.trusthold.lease.dtos.LeaseActivityEvent;
import com.trusthold.lease.model.LeaseActivity;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

@Mapper(componentModel = "spring")
public interface LeaseActivityMapper {

  @Mapping(target="activity", expression="java(event.activity().getLabel())")
  LeaseActivity toEntity(LeaseActivityEvent event);

  @Mapping(target="actorName", source="actorName")
  @Mapping(target="actorRole", source="actorRole")
  @Mapping(target="description", source="leaseActivity.description")
  @Mapping(target="createdAt", source="leaseActivity.createdAt")
  LeaseActivityDto toActivityDto(LeaseActivity leaseActivity, String actorName, String actorRole);
}
