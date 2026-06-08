package com.example.outfit.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public class ItemDtos {
    public record CreateItemReq(@NotNull Long userId, @NotBlank String name, String type, String color, String season, String weather, String material, String pattern, String style, String photoUrl) {}
    public record UpdateItemReq(String name, String type, String color, String season, String weather, String material, String pattern, String style, String photoUrl) {}
    public record ItemRes(Long id, Long userId, String name, String type, String color, String season, String weather, String material, String pattern, String style, String photoUrl) {}
}
