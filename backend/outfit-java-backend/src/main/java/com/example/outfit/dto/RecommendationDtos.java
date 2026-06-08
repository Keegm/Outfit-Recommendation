package com.example.outfit.dto;

import com.example.outfit.dto.ItemDtos.ItemRes;

import java.util.List;

public class RecommendationDtos {
    public record OutfitRecommendationRes(Long userId, String season, String occasion, List<ItemRes> items, String rationale) {}
}
