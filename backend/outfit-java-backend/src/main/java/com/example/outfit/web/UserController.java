package com.example.outfit.web;

import com.example.outfit.domain.User;
import com.example.outfit.domain.UserRole;
import com.example.outfit.dto.UserDtos.CreateUserReq;
import com.example.outfit.dto.UserDtos.UserRes;
import com.example.outfit.mapper.Mappers;
import com.example.outfit.service.UserService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/users")
public class UserController {
    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    @GetMapping
    public List<UserRes> list() {
        return userService.all().stream().map(Mappers::toRes).toList();
    }

    @GetMapping("/me")
    public UserRes me() {
        // stub user
        User demo = new User();
        demo.setId(0L);
        demo.setEmail("demo@example.com");
        demo.setDisplayName("Demo User");
        demo.setRole(UserRole.USER);
        return Mappers.toRes(demo);
    }

    @PostMapping
    public UserRes create(@Valid @RequestBody CreateUserReq req) {
        return Mappers.toRes(userService.create(req.email(), req.displayName(), req.password()));
    }
}
