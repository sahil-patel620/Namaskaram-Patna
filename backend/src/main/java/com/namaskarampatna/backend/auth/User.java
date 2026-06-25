package com.namaskarampatna.backend.auth;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "users")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(unique = true, nullable = false)
    private String username;

    @Column(nullable = false)
    private String password;

    @Column(nullable = false)
    private String role; // CUSTOMER, ADMIN, MANAGER, CASHIER

    private String name;
    private String email;
    private String phone;
    private int loyaltyPoints;
    private String address;

    @PrePersist
    @PreUpdate
    public void normalizePhone() {
        if (this.phone != null) {
            String digits = this.phone.replaceAll("[^\\d]", "");
            this.phone = digits.length() >= 10 ? digits.substring(digits.length() - 10) : digits;
        }
    }
}
