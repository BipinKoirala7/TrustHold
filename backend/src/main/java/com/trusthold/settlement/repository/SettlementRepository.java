package com.trusthold.settlement.repository;

import com.trusthold.settlement.model.Proposal;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.UUID;

public interface SettlementRepository extends JpaRepository<Proposal, UUID> {
}
