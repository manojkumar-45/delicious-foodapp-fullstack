package com.delicious.backend.model;


import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDateTime;
import java.util.List;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Table(name = "customers")
public class Customer {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String customerName;
    private String phoneNumber;

    @Column(columnDefinition = "TEXT")
    private String fullAddress;

    private String paymentMethod;

    private Double total;

    @CreationTimestamp
    private LocalDateTime orderedDateTime;

    @OneToMany(mappedBy = "customer", cascade = CascadeType.ALL)
    private List<OrderItem> items;
}
