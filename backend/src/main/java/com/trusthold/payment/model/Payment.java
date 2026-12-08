package com.trusthold.payment.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import lombok.Getter;
import lombok.Setter;
import org.hibernate.annotations.CreationTimestamp;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.UUID;

@Entity
@Table(name = "payments")
@Getter
@Setter
public class Payment {

  @Id
  @GeneratedValue(strategy = GenerationType.UUID)
  private UUID id;

  @NotNull(message = "Lease ID is required")
  @Column(name = "lease_id", nullable = false, updatable = false)
  private UUID leaseId;

  @NotNull(message = "Payment type is required")
  @Enumerated(EnumType.STRING)
  @Column(nullable = false, updatable = false, length = 20)
  private PaymentType type;

  @NotNull(message = "Payment status is required")
  @Enumerated(EnumType.STRING)
  @Column(nullable = false, length = 20)
  private PaymentStatus status;

  @NotNull(message = "Payment amount is required")
  @Positive(message = "Payment amount must be positive")
  @Column(nullable = false, updatable = false, precision = 12, scale = 2)
  private BigDecimal amount;

  @NotNull(message = "Transaction ID is required")
  @Column(name = "transaction_id", nullable = false, unique = true)
  private UUID transactionId;

  @Column(name = "gateway_ref_id")
  private String gatewayRefId;

  @CreationTimestamp
  @Column(name = "created_at", nullable = false, updatable = false)
  private Instant createdAt;

  @Column(name = "completed_at")
  private Instant completedAt;
}
