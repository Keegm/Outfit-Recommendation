package com.example.outfit.service;

import com.example.outfit.domain.User;
import com.example.outfit.domain.UserRole;
import com.example.outfit.dto.UserDtos.AuthRes;
import com.example.outfit.repo.UserRepository;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.transaction.annotation.Transactional;

import static org.junit.jupiter.api.Assertions.*;

@SpringBootTest
@Transactional
class UserServiceTest {

    @Autowired
    private UserService userService;

    @Autowired
    private UserRepository userRepository;

    @Test
    void createUserFailsOnDuplicateEmail() {
        userService.createUser("dup@example.com", "Dup User", "password1");

        IllegalArgumentException ex = assertThrows(IllegalArgumentException.class,
                () -> userService.createUser("dup@example.com", "Another User", "password2"));
        assertEquals("Email already exists", ex.getMessage());
    }

    @Test
    void authenticateFailsOnWrongPassword() {
        userService.createUser("wrongpass@example.com", "Wrong Pass", "correctPass");

        IllegalArgumentException ex = assertThrows(IllegalArgumentException.class,
                () -> userService.authenticate("wrongpass@example.com", "badPass"));
        assertEquals("Invalid credentials", ex.getMessage());
    }

    @Test
    void authenticateAdminRejectsNonAdminUser() {
        userService.createUser("regular@example.com", "Regular User", "abc12345");

        IllegalArgumentException ex = assertThrows(IllegalArgumentException.class,
                () -> userService.authenticateAdmin("regular@example.com", "abc12345"));
        assertEquals("Admin credentials required", ex.getMessage());
    }

    @Test
    void createAdminPersistsAdminRole() {
        String email = "admin+" + java.util.UUID.randomUUID() + "@example.com";
        AuthRes adminAuth = userService.createAdmin(email, "Admin User", "securePass!");
        assertEquals(UserRole.ADMIN, adminAuth.role());

        User stored = userRepository.findByEmail(email).orElseThrow();
        assertEquals(UserRole.ADMIN, stored.getRole());
    }

    @Test
    void passwordIsStoredHashedNotPlaintext() {
        String rawPassword = "plaintext1!";
        userService.createUser("hashcheck@example.com", "Hash Check", rawPassword);

        User stored = userRepository.findByEmail("hashcheck@example.com").orElseThrow();
        assertNotEquals(rawPassword, stored.getPassword(), "Password should be hashed, not stored as plain text");

        // Ensure hashed password still validates
        AuthRes auth = userService.authenticate("hashcheck@example.com", rawPassword);
        assertNotNull(auth.token());
    }
}
