package com.example.outfit.web;

import com.example.outfit.dto.UserDtos.AuthRes;
import com.example.outfit.dto.UserDtos.CreateAdminReq;
import com.example.outfit.dto.UserDtos.CreateUserReq;
import com.example.outfit.dto.UserDtos.SignInReq;
import com.example.outfit.service.UserService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {
    private final UserService userService;

    public AuthController(UserService userService) {
        this.userService = userService;
    }

    @PostMapping("/signin")
    public AuthRes signIn(@Valid @RequestBody SignInReq req) {
        return userService.authenticate(req.email(), req.password());
    }

    @PostMapping("/signup")
    public AuthRes signUp(@Valid @RequestBody CreateUserReq req) {
        return userService.createUser(req.email(), req.displayName(), req.password());
    }

    @PostMapping("/admin/signin")
    public AuthRes adminSignIn(@Valid @RequestBody SignInReq req) {
        return userService.authenticateAdmin(req.email(), req.password());
    }

    @PostMapping("/admin/signup")
    public AuthRes adminSignUp(@Valid @RequestBody CreateAdminReq req) {
        return userService.createAdmin(req.email(), req.displayName(), req.password());
    }
}
