package com.example.outfit.service.rules;

import com.example.outfit.domain.Item;
import com.example.outfit.domain.Outfit;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class RuleService {

    private final RuleEngine ruleEngine;

    public RuleService(RuleEngine ruleEngine) {
        this.ruleEngine = ruleEngine; // Spring injects SimpleRuleEngine
    }

    public boolean isOutfitRecommended(Outfit outfit,
                                       List<Item> items,
                                       RuleEngine.RuleContext ctx) {
        return ruleEngine.evaluateOutfit(outfit, items, ctx);
    }
}
