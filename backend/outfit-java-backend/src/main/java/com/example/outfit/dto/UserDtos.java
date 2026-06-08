package com.example.outfit.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import com.example.outfit.domain.UserRole;

public class UserDtos {
    public record CreateUserReq(@Email String email, String displayName, @NotBlank String password) {}
    public record CreateAdminReq(@Email String email, String displayName, @NotBlank String password) {}
    public record UserRes(Long id, String email, String displayName, UserRole role) {}
    public record SignInReq(@Email String email, @NotBlank String password) {}
    public record AuthRes(Long id, String email, String displayName, String token, UserRole role) {}
}
