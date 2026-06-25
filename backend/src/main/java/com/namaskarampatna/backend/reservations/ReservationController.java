package com.namaskarampatna.backend.reservations;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/reservations")
@CrossOrigin(origins = "*")
public class ReservationController {

    @Autowired
    private ReservationRepository reservationRepository;

    @GetMapping
    public List<Reservation> getAllReservations() {
        return reservationRepository.findAll();
    }

    @GetMapping("/user")
    public List<Reservation> getUserReservations(@RequestParam String phone) {
        if (phone == null || phone.trim().isEmpty()) {
            return java.util.Collections.emptyList();
        }
        String digits = phone.replaceAll("[^\\d]", "");
        String normalized = digits.length() >= 10 ? digits.substring(digits.length() - 10) : digits;
        return reservationRepository.findByPhone(normalized);
    }

    @PostMapping
    public Reservation createReservation(@RequestBody Reservation reservation) {
        if (reservation.getBookingCode() == null) {
            reservation.setBookingCode("RES-" + (int) (10000 + Math.random() * 90000));
        }
        if (reservation.getCreatedAt() == null) {
            reservation.setCreatedAt(java.time.LocalDateTime.now().toString());
        }
        return reservationRepository.save(reservation);
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<Reservation> updateReservationStatus(
            @PathVariable Long id,
            @RequestParam String status,
            @RequestParam(required = false) String tableNumber) {
        return reservationRepository.findById(id)
                .map(res -> {
                    res.setStatus(status);
                    if (tableNumber != null) {
                        res.setTableNumber(tableNumber);
                    }
                    return ResponseEntity.ok(reservationRepository.save(res));
                })
                .orElse(ResponseEntity.notFound().build());
    }
}
