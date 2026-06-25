package com.namaskarampatna.backend.reservations;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.PrePersist;
import jakarta.persistence.PreUpdate;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Reservation {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    private String bookingCode; // e.g. RES-12345
    private String name;
    private String email;
    private String phone;
    private String date;
    private String time;
    private Integer guests;
    private String status = "PENDING"; // PENDING, APPROVED, REJECTED
    private String tableNumber;
    private String createdAt;

    @PrePersist
    @PreUpdate
    public void normalizePhone() {
        if (this.phone != null) {
            String digits = this.phone.replaceAll("[^\\d]", "");
            this.phone = digits.length() >= 10 ? digits.substring(digits.length() - 10) : digits;
        }
    }
}
