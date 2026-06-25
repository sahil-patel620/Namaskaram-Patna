package com.namaskarampatna.backend.orders;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "customer_order") // 'order' is a reserved keyword in SQL databases
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Order {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    private String orderCode; // e.g. ORD-123456
    private Double subtotal;
    private Double discount;
    private Double taxes;
    private Double delivery;
    private Double total;
    private String address;
    private String phone;
    private String customerName;
    private String paymentMethod;
    private String paymentStatus;
    private String status = "NEW"; // NEW, ACCEPTED, PREPARING, DELIVERED, CANCELLED
    private String createdAt;
    private Integer loyaltyPointsGained;

    @OneToMany(cascade = CascadeType.ALL, fetch = FetchType.EAGER)
    @JoinColumn(name = "order_id")
    private List<OrderItem> items = new ArrayList<>();

    @PrePersist
    @PreUpdate
    public void normalizePhone() {
        if (this.phone != null) {
            String digits = this.phone.replaceAll("[^\\d]", "");
            this.phone = digits.length() >= 10 ? digits.substring(digits.length() - 10) : digits;
        }
    }
}
