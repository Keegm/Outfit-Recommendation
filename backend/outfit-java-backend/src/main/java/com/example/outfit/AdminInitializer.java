package com.example.outfit;

import com.example.outfit.repo.UserRepository;
import com.example.outfit.service.UserService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class AdminInitializer implements CommandLineRunner {
    private static final Logger log = LoggerFactory.getLogger(AdminInitializer.class);

    private final UserRepository userRepo;
    private final UserService userService;

    @Value("${admin.email:admin@example.com}")
    private String adminEmail;

    @Value("${admin.password:admin123}")
    private String adminPassword;

    @Value("${admin.display-name:Admin}")
    private String adminDisplayName;

    public AdminInitializer(UserRepository userRepo, UserService userService) {
        this.userRepo = userRepo;
        this.userService = userService;
    }

    @Override
    public void run(String... args) {
        if (userRepo.findByEmail(adminEmail).isEmpty()) {
            userService.createAdmin(adminEmail, adminDisplayName, adminPassword);
            log.info("Admin user initialized at {}", adminEmail);
        }
    }
}
