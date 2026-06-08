package com.example.outfit.service.rules;

import com.example.outfit.domain.Item;
import com.example.outfit.domain.Outfit;

import java.util.List;

public interface RuleEngine {

    // Context passed from the API (optional filters)
    record RuleContext(String season, String occasion) {}

    /**
     * Evaluate whether an outfit is recommended under the given context.
     *
     * Implementations can consider season, occasion, required item coverage, or other
     * heuristics to decide if an outfit is suitable.
     */
    boolean evaluateOutfit(Outfit outfit, List<Item> items, RuleContext ctx);
}
