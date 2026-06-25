package com.namaskarampatna.backend.orders;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/orders")
@CrossOrigin(origins = "*")
public class OrderController {

    @Autowired
    private OrderRepository orderRepository;

    @GetMapping
    public List<Order> getAllOrders() {
        return orderRepository.findAll();
    }

    @GetMapping("/user")
    public List<Order> getUserOrders(@RequestParam String phone) {
        if (phone == null || phone.trim().isEmpty()) {
            return java.util.Collections.emptyList();
        }
        String digits = phone.replaceAll("[^\\d]", "");
        String normalized = digits.length() >= 10 ? digits.substring(digits.length() - 10) : digits;
        return orderRepository.findByPhone(normalized);
    }

    @PostMapping
    public Order createOrder(@RequestBody Order order) {
        if (order.getOrderCode() == null) {
            order.setOrderCode("ORD-" + (int) (100000 + Math.random() * 900000));
        }
        if (order.getCreatedAt() == null) {
            order.setCreatedAt(java.time.LocalDateTime.now().toString());
        }
        return orderRepository.save(order);
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<Order> updateOrderStatus(@PathVariable Long id, @RequestParam String status) {
        return orderRepository.findById(id)
                .map(order -> {
                    order.setStatus(status);
                    if (status.equals("DELIVERED") && order.getPaymentMethod().equals("COD")) {
                        order.setPaymentStatus("PAID");
                    }
                    return ResponseEntity.ok(orderRepository.save(order));
                })
                .orElse(ResponseEntity.notFound().build());
    }
}
