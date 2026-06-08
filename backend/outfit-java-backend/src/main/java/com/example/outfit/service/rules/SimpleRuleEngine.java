package com.example.outfit.service.rules;

import com.example.outfit.domain.Item;
import com.example.outfit.domain.Outfit;
import org.springframework.stereotype.Component;

import java.util.List;

/**
 * Example heuristic:
 * - If a season is specified, at least half of items should match that season.
 * - Occasion is *not* used here yet, but it’s available in RuleContext.
 */
@Component
public class SimpleRuleEngine implements RuleEngine {

    @Override
    public boolean evaluateOutfit(Outfit outfit, List<Item> items, RuleContext ctx) {
        if (items == null || items.isEmpty()) {
            return false; // nothing to recommend
        }

        String season = ctx == null ? null : ctx.season();
        String occasion = ctx == null ? null : ctx.occasion();

        boolean seasonPass = season == null || season.isBlank() || seasonMatch(items, season);
        boolean occasionPass = occasion == null || occasion.isBlank() || occasionMatch(items, occasion);
        boolean coveragePass = hasCorePieces(items);

        return seasonPass && occasionPass && coveragePass;
    }

    private boolean seasonMatch(List<Item> items, String season) {
        long matches = items.stream()
                .filter(i -> i.getSeason() != null && i.getSeason().equalsIgnoreCase(season))
                .count();
        return matches * 2 >= items.size(); // at least half match requested season
    }

    private boolean occasionMatch(List<Item> items, String occasion) {
        String lowered = occasion.toLowerCase();
        return items.stream().anyMatch(i -> {
            String style = i.getStyle();
            String material = i.getMaterial() == null ? "" : i.getMaterial().toLowerCase();
            String type = i.getType() == null ? "" : i.getType().toLowerCase();

            if (style != null && style.toLowerCase().contains(lowered)) return true;

            switch (lowered) {
                case "formal", "dressy" -> {
                    if (material.contains("wool") || material.contains("silk") || material.contains("satin") || type.contains("blazer") || type.contains("suit")) return true;
                }
                case "casual" -> {
                    if (material.contains("cotton") || material.contains("denim") || type.contains("tee") || type.contains("t-shirt")) return true;
                }
                case "work", "office" -> {
                    if (type.contains("blazer") || type.contains("button") || type.contains("slack") || material.contains("wool")) return true;
                }
                case "party", "evening" -> {
                    if (material.contains("sequin") || material.contains("satin") || material.contains("velvet") || type.contains("dress")) return true;
                }
                case "athleisure", "gym", "workout", "sport" -> {
                    if (material.contains("spandex") || material.contains("nylon") || type.contains("legging") || type.contains("trainer")) return true;
                }
                case "date" -> {
                    if (material.contains("silk") || type.contains("dress") || style != null && style.toLowerCase().contains("romantic")) return true;
                }
                default -> {
                    // Unknown occasion: do not fail; accept
                    return true;
                }
            }
            return false;
        });
    }

    private boolean hasCorePieces(List<Item> items) {
        boolean hasTop = items.stream().anyMatch(i -> canonicalType(i.getType()).equals("top"));
        boolean hasBottom = items.stream().anyMatch(i -> canonicalType(i.getType()).equals("bottom"));
        boolean hasShoes = items.stream().anyMatch(i -> canonicalType(i.getType()).equals("shoes"));
        boolean hasOnePiece = items.stream().anyMatch(i -> canonicalType(i.getType()).equals("onepiece"));
        // One-piece covers top+bottom
        if (hasOnePiece && hasShoes) return true;

        int count = (hasTop ? 1 : 0) + (hasBottom ? 1 : 0) + (hasShoes ? 1 : 0);
        return count >= 2;
    }

    private String canonicalType(String type) {
        if (type == null) return "other";
        String t = type.trim().toLowerCase();
        if (t.contains("dress") || t.contains("gown") || t.contains("romper") || t.contains("jumpsuit")) return "onepiece";
        if (t.contains("top") || t.contains("shirt") || t.contains("tee") || t.contains("hoodie")) return "top";
        if (t.contains("bottom") || t.contains("pant") || t.contains("jean") || t.contains("skirt") || t.contains("short")) return "bottom";
        if (t.contains("shoe") || t.contains("sneaker") || t.contains("boot")) return "shoes";
        return "other";
    }
}
