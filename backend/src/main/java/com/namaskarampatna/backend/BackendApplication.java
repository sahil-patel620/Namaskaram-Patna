package com.namaskarampatna.backend;

import com.namaskarampatna.backend.menu.MenuItem;
import com.namaskarampatna.backend.menu.MenuItemRepository;
import com.namaskarampatna.backend.reviews.Review;
import com.namaskarampatna.backend.reviews.ReviewRepository;
import com.namaskarampatna.backend.auth.User;
import com.namaskarampatna.backend.auth.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

import com.namaskarampatna.backend.orders.OrderRepository;
import com.namaskarampatna.backend.reservations.ReservationRepository;
import com.namaskarampatna.backend.coupon.Coupon;
import com.namaskarampatna.backend.coupon.CouponRepository;
import java.util.List;

@SpringBootApplication
public class BackendApplication {

    public static void main(String[] args) {
        SpringApplication.run(BackendApplication.class, args);
    }

    @Bean
    public CommandLineRunner seedDatabase(MenuItemRepository menuRepository, ReviewRepository reviewRepository, UserRepository userRepository, com.namaskarampatna.backend.slider.SliderRepository sliderRepository, OrderRepository orderRepository, ReservationRepository reservationRepository, CouponRepository couponRepository) {
        return args -> {
            // Clean up invalid/empty menu items from previous failed inserts
            try {
                menuRepository.findAll().forEach(item -> {
                    if (item.getName() == null || item.getName().trim().isEmpty() || item.getPrice() == null) {
                        menuRepository.delete(item);
                        System.out.println("Cleaned up empty/invalid menu item on startup: ID " + item.getId());
                    }
                });
            } catch (Exception e) {
                System.err.println("Clean up of invalid menu items failed: " + e.getMessage());
            }

            // 0. One-time startup database normalization and deduplication for phone numbers to last 10 digits
            try {
                // First, normalize all user phone numbers to last 10 digits
                userRepository.findAll().forEach(u -> {
                    if (u.getPhone() != null) {
                        String digits = u.getPhone().replaceAll("[^\\d]", "");
                        String normalized = digits.length() >= 10 ? digits.substring(digits.length() - 10) : digits;
                        if (!normalized.equals(u.getPhone())) {
                            u.setPhone(normalized);
                            userRepository.save(u);
                        }
                    }
                });

                // Next, find duplicate users by normalized phone number
                java.util.Map<String, java.util.List<User>> usersByPhone = new java.util.HashMap<>();
                userRepository.findAll().forEach(u -> {
                    if (u.getPhone() != null && !u.getPhone().isEmpty()) {
                        usersByPhone.computeIfAbsent(u.getPhone(), k -> new java.util.ArrayList<>()).add(u);
                    }
                });

                usersByPhone.forEach((phone, list) -> {
                    if (list.size() > 1) {
                        // Sort by "completeness": prefer users with real emails and names, then loyalty points
                        list.sort((u1, u2) -> {
                            int score1 = 0;
                            int score2 = 0;
                            if (u1.getEmail() != null && !u1.getEmail().isEmpty() && !u1.getEmail().contains("example.com")) score1 += 10;
                            if (u2.getEmail() != null && !u2.getEmail().isEmpty() && !u2.getEmail().contains("example.com")) score2 += 10;
                            if (u1.getName() != null && !u1.getName().equals("Guest Customer")) score1 += 5;
                            if (u2.getName() != null && !u2.getName().equals("Guest Customer")) score2 += 5;
                            score1 += u1.getLoyaltyPoints();
                            score2 += u2.getLoyaltyPoints();
                            return Integer.compare(score2, score1); // Descending score (highest score first)
                        });

                        // Keep the first (best) user, delete the rest
                        User bestUser = list.get(0);
                        for (int i = 1; i < list.size(); i++) {
                            User duplicate = list.get(i);
                            
                            // Re-assign duplicate's orders to the best user
                            final String dupPhone = duplicate.getPhone();
                            orderRepository.findByPhone(dupPhone).forEach(o -> {
                                o.setPhone(bestUser.getPhone());
                                orderRepository.save(o);
                            });

                            // Re-assign duplicate's reservations to the best user
                            reservationRepository.findByPhone(dupPhone).forEach(r -> {
                                r.setPhone(bestUser.getPhone());
                                reservationRepository.save(r);
                            });

                            // Delete duplicate user
                            userRepository.delete(duplicate);
                            System.out.println("Deleted duplicate user account for phone: " + phone + " (Kept: " + bestUser.getUsername() + ")");
                        }
                    }
                });

                // Also normalize orders and reservations
                orderRepository.findAll().forEach(o -> {
                    if (o.getPhone() != null) {
                        String digits = o.getPhone().replaceAll("[^\\d]", "");
                        String normalized = digits.length() >= 10 ? digits.substring(digits.length() - 10) : digits;
                        if (!normalized.equals(o.getPhone())) {
                            o.setPhone(normalized);
                            orderRepository.save(o);
                        }
                    }
                });
                reservationRepository.findAll().forEach(r -> {
                    if (r.getPhone() != null) {
                        String digits = r.getPhone().replaceAll("[^\\d]", "");
                        String normalized = digits.length() >= 10 ? digits.substring(digits.length() - 10) : digits;
                        if (!normalized.equals(r.getPhone())) {
                            r.setPhone(normalized);
                            reservationRepository.save(r);
                        }
                    }
                });
                System.out.println("=== Database phone numbers normalized and deduplicated on startup ===");
            } catch (Exception e) {
                System.err.println("Database phone numbers normalization and deduplication failed: " + e.getMessage());
            }

            if (userRepository.count() == 0) {
                userRepository.save(new User(null, "admin", "Sahil9090", "ADMIN", "Aarav Sharma", "admin@namaskarampatna.com", "+91 98765 43210", 240, "Maurya Lok, Patna, Bihar"));
                userRepository.save(new User(null, "manager", "manager123", "MANAGER", "Suresh Pillai", "suresh@namaskarampatna.com", "+91 98765 43211", 120, "Boring Road, Patna, Bihar"));
                userRepository.save(new User(null, "cashier", "cashier123", "CASHIER", "Ram Chandra", "ram@namaskarampatna.com", "+91 98765 43212", 50, "Kankarbagh, Patna, Bihar"));
                userRepository.save(new User(null, "customer", "customer123", "CUSTOMER", "Sahil Kumar", "sahil@example.com", "+91 90909 09090", 80, "Bailey Road, Patna, Bihar"));
            }
            if (menuRepository.count() == 0) {
                List<MenuItem> initialMenu = List.of(
                    // Breakfast
                    new MenuItem(null, "Sattu Masala Dosa", "Crispy rice crepe stuffed with spiced Bihari sattu (roasted gram flour) and served with coconut chutney and tomato sambar.", 180.0, "Breakfast", true, "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=600&auto=format&fit=crop&q=80", true, 4.8, 0),
                    new MenuItem(null, "Litti Sambar Combo", "Bihari roasted wheat balls filled with spiced sattu, served with traditional South Indian sambar and coconut chutney.", 210.0, "Breakfast", true, "https://images.unsplash.com/photo-1541832676-9b763b0239ab?w=600&auto=format&fit=crop&q=80", true, 4.9, 0),
                    new MenuItem(null, "Idli Podi Ghee", "Soft steamed rice cakes tossed in aromatic gunpowder spices and pure ghee.", 120.0, "Breakfast", true, "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=600&auto=format&fit=crop&q=80", true, 4.7, 0),

                    // Lunch
                    new MenuItem(null, "Bihari Fish Curry Meals", "Rohu fish prepared in mustard paste gravy, served with Ponni rice, rasam, and banana leaf accompaniments.", 340.0, "Lunch", false, "https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=600&auto=format&fit=crop&q=80", true, 4.9, 0),
                    new MenuItem(null, "Chettinad Chicken Litti", "Juicy Littis dipped in spicy and aromatic Chettinad chicken curry. A true culture fusion.", 320.0, "Lunch", false, "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=600&auto=format&fit=crop&q=80", true, 4.8, 0),
                    new MenuItem(null, "Avial & Champaran Mutton Rice", "Traditional Champaran handi mutton served alongside classic South Indian mixed veg Avial and steamed rice.", 420.0, "Lunch", false, "https://images.unsplash.com/photo-1544025162-d76694265947?w=800&auto=format&fit=crop&q=80", true, 4.9, 0),

                    // Dinner
                    new MenuItem(null, "Chana Dal Vada & Ghugni", "Crispy South Indian lentil fritters served on a bed of Bihari style yellow peas curry (Ghugni).", 160.0, "Dinner", true, "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=600&auto=format&fit=crop&q=80", true, 4.6, 0),
                    new MenuItem(null, "Malabar Parotta & Egg Bhurji Bihari Style", "Flaky layered Malabar bread served with spicy sattu-infused scrambled eggs.", 190.0, "Dinner", false, "https://images.unsplash.com/photo-1627308595229-7830a5c91f9f?w=600&auto=format&fit=crop&q=80", true, 4.5, 0),
                    new MenuItem(null, "Sattu Onion Uttapam", "Thick savory rice pancakes topped with high-protein sattu, chopped onions, and green chilies.", 170.0, "Dinner", true, "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=600&auto=format&fit=crop&q=80", true, 4.7, 0),

                    // Beverages
                    new MenuItem(null, "Filter Coffee", "Traditional South Indian chicory-blend coffee frothed to perfection in brass tumblers.", 80.0, "Beverages", true, "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=600&auto=format&fit=crop&q=80", true, 4.9, 0),
                    new MenuItem(null, "Sattu Cooler (Masala)", "Refreshing Bihari summer drink made of roasted gram flour, roasted cumin, black salt, and lemon juice.", 90.0, "Beverages", true, "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=600&auto=format&fit=crop&q=80", true, 4.8, 0),

                    // Desserts
                    new MenuItem(null, "Makhana Payasam", "Creamy South Indian milk pudding made with puffed lotus seeds (makhana) from North Bihar.", 150.0, "Desserts", true, "https://images.unsplash.com/photo-1587314168485-3236d6710814?w=600&auto=format&fit=crop&q=80", true, 4.9, 0),
                    new MenuItem(null, "Thekua with Elaneer Payasam", "Crispy, deep-fried Bihari wheat biscuit served alongside chilled tender coconut pudding.", 160.0, "Desserts", true, "https://images.unsplash.com/photo-1605697040924-852290f6e0d5?w=600&auto=format&fit=crop&q=80", true, 4.8, 0)
                );
                menuRepository.saveAll(initialMenu);
            }

            if (reviewRepository.count() == 0) {
                List<Review> initialReviews = List.of(
                    new Review(null, "Ramesh Kumar", 5, "The Sattu Masala Dosa is an absolute masterpiece! Combining the high-protein sattu filling with the crispiness of a dosa is brilliant.", true, "2026-06-20"),
                    new Review(null, "Srividya Raman", 5, "I was skeptical about Litti Sambar, but the textures go incredibly well together. Highly recommend Namaskaram Patna!", true, "2026-06-22"),
                    new Review(null, "Amit Yadav", 4, "Great ambiance, very fast service. The Champaran mutton meals are loaded. Coffee is authentic South Indian style.", true, "2026-06-23")
                );
                reviewRepository.saveAll(initialReviews);
            }

            if (sliderRepository.count() == 0) {
                List<com.namaskarampatna.backend.slider.Slider> initialSliders = List.of(
                    new com.namaskarampatna.backend.slider.Slider(null, "Order your \n favourite food here", "Choose from a diverse menu featuring a delectable array of dishes crafted with the finest ingredients and culinary expertise. Our mission is to satisfy your cravings.", "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&auto=format&fit=crop&q=80"),
                    new com.namaskarampatna.backend.slider.Slider(null, "Authentic \n Sattu Masala Dosa", "Experience the unique fusion of a crispy South Indian dosa stuffed with spicy, roasted Bihari sattu. A breakfast revolution you must try.", "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=800&auto=format&fit=crop&q=80"),
                    new com.namaskarampatna.backend.slider.Slider(null, "Traditional \n Champaran Mutton", "Slow-roasted in a clay handi with pure mustard oil and whole spices. Our Champaran Mutton is a rich, aromatic tribute to Bihari heritage.", "https://images.unsplash.com/photo-1544025162-d76694265947?w=800&auto=format&fit=crop&q=80")
                );
                sliderRepository.saveAll(initialSliders);
            }

            if (couponRepository.count() == 0) {
                couponRepository.save(new Coupon(null, "NAMASKARAM10", 10, 500, true));
                couponRepository.save(new Coupon(null, "BIHARSOUTH20", 20, 1000, true));
                couponRepository.save(new Coupon(null, "WELCOME50", 15, 200, true));
            }
        };
    }
}
