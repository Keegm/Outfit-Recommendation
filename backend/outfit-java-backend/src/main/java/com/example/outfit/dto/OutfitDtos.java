package com.example.outfit.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

import java.util.List;

public class OutfitDtos {
    public record CreateOutfitReq(@NotNull Long userId, @NotBlank String title, String occasion, java.util.List<Long> itemIds) {}
    public record UpdateOutfitReq(String title, String occasion, java.util.List<Long> itemIds) {}
    public record OutfitRes(Long id, Long userId, String title, String occasion, java.util.List<Long> itemIds) {}
}
