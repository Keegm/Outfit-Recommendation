package com.example.outfit.service;

import com.example.outfit.domain.User;
import com.example.outfit.domain.UserRole;
import com.example.outfit.dto.UserDtos.AuthRes;
import com.example.outfit.repo.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.util.Base64;
import java.util.List;
import java.util.UUID;

@Service
@Transactional
public class UserService {
    private final UserRepository userRepo;

    public UserService(UserRepository userRepo) {
        this.userRepo = userRepo;
    }

    public List<User> all() {
        return userRepo.findAll();
    }

    public User getOrThrow(Long id) {
        return userRepo.findById(id).orElseThrow(() -> new IllegalArgumentException("User not found"));
    }

    public AuthRes createUser(String email, String displayName, String password) {
        return toAuthRes(createUserWithRole(email, displayName, password, UserRole.USER));
    }

    public AuthRes createAdmin(String email, String displayName, String password) {
        return toAuthRes(createUserWithRole(email, displayName, password, UserRole.ADMIN));
    }

    public User create(String email, String displayName, String password) {
        return createUserWithRole(email, displayName, password, UserRole.USER);
    }

    public AuthRes authenticate(String email, String password) {
        return toAuthRes(authenticateInternal(email, password, null));
    }

    public AuthRes authenticateAdmin(String email, String password) {
        return toAuthRes(authenticateInternal(email, password, UserRole.ADMIN));
    }

    private User authenticateInternal(String email, String password, UserRole requiredRole) {
        User user = userRepo.findByEmail(email)
                .orElseThrow(() -> new IllegalArgumentException("Invalid credentials"));

        String hashedPassword = hashPassword(password);
        if (!user.getPassword().equals(hashedPassword)) {
            throw new IllegalArgumentException("Invalid credentials");
        }

        if (user.getRole() == null) {
            user.setRole(UserRole.USER);
        }

        if (requiredRole != null && user.getRole() != requiredRole) {
            throw new IllegalArgumentException("Admin credentials required");
        }

        return user;
    }

    private User createUserWithRole(String email, String displayName, String password, UserRole role) {
        if (userRepo.findByEmail(email).isPresent()) {
            throw new IllegalArgumentException("Email already exists");
        }

        User user = new User();
        user.setEmail(email);
        user.setDisplayName(displayName);
        user.setPassword(hashPassword(password));
        user.setRole(role == null ? UserRole.USER : role);

        return userRepo.save(user);
    }

    private AuthRes toAuthRes(User user) {
        UserRole role = user.getRole() == null ? UserRole.USER : user.getRole();
        if (user.getRole() == null) {
            user.setRole(role);
        }
        String token = generateToken(user);
        return new AuthRes(user.getId(), user.getEmail(), user.getDisplayName(), token, role);
    }

    private String hashPassword(String password) {
        try {
            MessageDigest digest = MessageDigest.getInstance("SHA-256");
            byte[] hash = digest.digest(password.getBytes(StandardCharsets.UTF_8));
            return Base64.getEncoder().encodeToString(hash);
        } catch (NoSuchAlgorithmException e) {
            throw new RuntimeException("Error hashing password", e);
        }
    }

    private String generateToken(User user) {
        // Simple token generation - you can enhance this later
        return UUID.randomUUID().toString() + "|" + user.getId();
    }
}
