package com.trusthold.lease.service;

import com.trusthold.lease.dtos.LeaseActivityEvent;
import com.trusthold.lease.model.LeaseActivity;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

@Mapper(componentModel = "spring")
public interface LeaseActivityMapper {

  @Mapping(target="activity", expression="java(event.activity().getLabel())")
  LeaseActivity toEntity(LeaseActivityEvent event);
}
