package com.namaskarampatna.backend.auth;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@RestController
@RequestMapping("/auth")
@CrossOrigin(origins = "*")
public class AuthController {

    @Autowired
    private UserRepository userRepository;

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest request) {
        Optional<User> userOpt = userRepository.findByUsernameOrEmail(request.getUsername(), request.getUsername());
        
        if (userOpt.isEmpty()) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body("Error: Username or Email '" + request.getUsername() + "' not found.");
        }

        User user = userOpt.get();
        
        // Simple plaintext validation for this local development context
        if (!user.getPassword().equals(request.getPassword())) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body("Error: Incorrect password entered.");
        }

        // Return user details on success (hiding password for security best practices)
        User responseUser = new User(
            user.getId(),
            user.getUsername(),
            null, // Hide password
            user.getRole(),
            user.getName(),
            user.getEmail(),
            user.getPhone(),
            user.getLoyaltyPoints(),
            user.getAddress()
        );

        return ResponseEntity.ok(responseUser);
    }

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody RegisterRequest request) {
        if (userRepository.existsByUsername(request.getUsername())) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body("Error: Username is already taken!");
        }

        User newUser = new User();
        newUser.setUsername(request.getUsername());
        newUser.setPassword(request.getPassword()); // Plaintext for local dev
        newUser.setRole("CUSTOMER"); // Defaults to CUSTOMER role
        newUser.setName(request.getName());
        newUser.setEmail(request.getEmail());
        newUser.setPhone(request.getPhone());
        newUser.setLoyaltyPoints(0); // Standard loyalty balance starts at zero
        newUser.setAddress(request.getAddress());

        User savedUser = userRepository.save(newUser);
        savedUser.setPassword(null); // Hide password in response
        
        return ResponseEntity.ok(savedUser);
    }

    @PostMapping("/mobile-login")
    public ResponseEntity<?> mobileLogin(@RequestBody MobileLoginRequest request) {
        if (request.getPhone() == null || request.getPhone().trim().isEmpty()) {
            return ResponseEntity.badRequest().body("Error: Phone number is required.");
        }
        String digits = request.getPhone().replaceAll("[^\\d]", "");
        String cleanPhone = digits.length() >= 10 ? digits.substring(digits.length() - 10) : digits;
        Optional<User> userOpt = userRepository.findByPhone(cleanPhone);
        
        if (userOpt.isPresent()) {
            User user = userOpt.get();
            user.setPassword(null); // Hide password
            return ResponseEntity.ok(user);
        } else {
            // Create a new user with empty address for first-time mobile login
            User newUser = new User();
            newUser.setUsername("user_" + cleanPhone);
            newUser.setPassword("otp-login"); // Dummy password
            newUser.setRole("CUSTOMER");
            newUser.setName("Guest Customer");
            newUser.setEmail("");
            newUser.setPhone(cleanPhone);
            newUser.setLoyaltyPoints(0);
            newUser.setAddress(""); // Empty address as requested

            User savedUser = userRepository.save(newUser);
            savedUser.setPassword(null);
            return ResponseEntity.ok(savedUser);
        }
    }

    @PutMapping("/update")
    public ResponseEntity<?> updateProfile(@RequestBody User updatedUser) {
        if (updatedUser.getId() == null) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Error: User ID is required");
        }
        
        Optional<User> userOpt = userRepository.findById(updatedUser.getId());
        if (userOpt.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Error: User not found");
        }
        
        User user = userOpt.get();
        if (updatedUser.getName() != null) user.setName(updatedUser.getName());
        if (updatedUser.getEmail() != null) user.setEmail(updatedUser.getEmail());
        if (updatedUser.getPhone() != null) user.setPhone(updatedUser.getPhone().replaceAll("\\s+", ""));
        if (updatedUser.getAddress() != null) user.setAddress(updatedUser.getAddress());
        
        User savedUser = userRepository.save(user);
        savedUser.setPassword(null);
        return ResponseEntity.ok(savedUser);
    }
}
