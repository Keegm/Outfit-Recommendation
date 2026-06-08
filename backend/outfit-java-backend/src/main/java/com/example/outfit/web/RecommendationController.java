package com.example.outfit.web;

import com.example.outfit.dto.RecommendationDtos.OutfitRecommendationRes;
import com.example.outfit.mapper.Mappers;
import com.example.outfit.service.RecommendationService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/recommendations")
public class RecommendationController {

    private final RecommendationService recommendationService;

    public RecommendationController(RecommendationService recommendationService) {
        this.recommendationService = recommendationService;
    }

    @GetMapping("/outfit")
    public OutfitRecommendationRes recommendOutfit(@RequestParam Long userId,
                                                   @RequestParam(required = false) String season,
                                                   @RequestParam(required = false) String occasion) {
        var rec = recommendationService.recommendOutfit(userId, season, occasion);
        var items = rec.items().stream().map(Mappers::toRes).toList();
        return new OutfitRecommendationRes(rec.userId(), rec.season(), rec.occasion(), items, rec.rationale());
    }
}
