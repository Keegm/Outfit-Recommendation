package com.example.outfit.web;

import com.example.outfit.domain.Outfit;
import com.example.outfit.dto.OutfitDtos.CreateOutfitReq;
import com.example.outfit.dto.OutfitDtos.OutfitRes;
import com.example.outfit.dto.OutfitDtos.UpdateOutfitReq;
import com.example.outfit.mapper.Mappers;
import com.example.outfit.service.OutfitService;
import com.example.outfit.service.rules.RuleEngine;
import com.example.outfit.service.rules.RuleService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/outfits")
public class OutfitController {
    private final OutfitService outfitService;
    private final RuleService ruleService;

    public OutfitController(OutfitService outfitService, RuleService ruleService) {
        this.outfitService = outfitService;
        this.ruleService = ruleService;
    }

    @GetMapping
    public List<OutfitRes> list(@RequestParam(required = false) Long userId) {
        return outfitService.list(userId).stream().map(Mappers::toRes).toList();
    }

    @GetMapping("/{id}")
    public OutfitRes get(@PathVariable Long id) {
        return Mappers.toRes(outfitService.get(id));
    }

    @PostMapping
    public OutfitRes create(@Valid @RequestBody CreateOutfitReq req) {
        Outfit o = outfitService.create(req.userId(), req.title(), req.occasion(), req.itemIds());
        return Mappers.toRes(o);
    }

    @PatchMapping("/{id}")
    public OutfitRes update(@PathVariable Long id, @Valid @RequestBody UpdateOutfitReq req) {
        Outfit o = outfitService.update(id, req.title(), req.occasion(), req.itemIds());
        return Mappers.toRes(o);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        outfitService.delete(id);
    }

    @GetMapping("/{id}/recommendation")
    public java.util.Map<String, Object> recommend(@PathVariable Long id,
                                                   @RequestParam(required = false) String season,
                                                   @RequestParam(required = false) String occasion) {
        var outfit = outfitService.get(id);
        var items = outfit.getItems().stream().toList();
        boolean ok = ruleService.isOutfitRecommended(outfit, items, new RuleEngine.RuleContext(season, occasion));
        return java.util.Map.of("outfitId", id, "recommended", ok);
    }
}
