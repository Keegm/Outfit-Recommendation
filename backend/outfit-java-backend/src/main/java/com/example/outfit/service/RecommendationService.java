package com.example.outfit.service;

import com.example.outfit.domain.Item;
import com.example.outfit.domain.User;
import com.example.outfit.repo.ItemRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.*;
import java.util.function.Function;
import java.util.stream.Collectors;

@Service
@Transactional(readOnly = true)
public class RecommendationService {

    private static final List<String> TARGET_TYPES = List.of("top", "bottom", "shoes", "accessory");
    private static final Set<String> NEUTRAL_COLORS = Set.of("black", "white", "gray", "grey", "navy", "beige", "tan", "denim", "cream");

    private final ItemRepository itemRepo;
    private final UserService userService;

    public RecommendationService(ItemRepository itemRepo, UserService userService) {
        this.itemRepo = itemRepo;
        this.userService = userService;
    }

    public OutfitRecommendation recommendOutfit(Long userId, String season, String occasion) {
        User user = userService.getOrThrow(userId);
        List<Item> items = itemRepo.findByUser(user);
        if (items.isEmpty()) {
            return new OutfitRecommendation(user.getId(), season, occasion, List.of(), "No items available to build a recommendation.");
        }

        String targetSeason = resolveSeason(items, season);
        String targetOccasion = resolveOccasion(items, occasion);
        List<Item> picks = pickItems(items, targetSeason, targetOccasion);

        String rationale = buildRationale(targetSeason, targetOccasion, picks.size(), items.size());
        return new OutfitRecommendation(user.getId(), targetSeason, targetOccasion, List.copyOf(picks), rationale);
    }

    private List<Item> pickItems(List<Item> items, String season, String occasion) {
        Map<String, List<Item>> byType = items.stream()
                .collect(Collectors.groupingBy(i -> canonicalType(i.getType())));

        Comparator<Item> scoring = Comparator
                .comparingInt((Item i) -> scoreItem(i, season, occasion)).reversed()
                .thenComparing(Item::getCreatedAt, Comparator.nullsLast(Comparator.reverseOrder()))
                .thenComparing(Item::getId, Comparator.nullsLast(Comparator.naturalOrder()));

        List<Item> picks = new ArrayList<>();
        Set<Long> usedIds = new HashSet<>();

        for (String type : TARGET_TYPES) {
            List<Item> candidates = byType.getOrDefault(type, List.of());
            candidates.stream()
                    .sorted(scoring)
                    .filter(i -> usedIds.add(i.getId()))
                    .findFirst()
                    .ifPresent(picks::add);
        }

        // If we didn't cover top+bottom but have a one-piece (dress/romper), add the best one-piece
        if (!containsType(picks, "top") || !containsType(picks, "bottom")) {
            byType.getOrDefault("onepiece", List.of()).stream()
                    .sorted(scoring)
                    .filter(i -> usedIds.add(i.getId()))
                    .findFirst()
                    .ifPresent(picks::add);
        }

        if (picks.size() < 4) {
            items.stream()
                    .sorted(scoring)
                    .filter(i -> usedIds.add(i.getId()))
                    .limit(4 - picks.size())
                    .forEach(picks::add);
        }

        return picks;
    }

    private String resolveSeason(List<Item> items, String requested) {
        if (requested != null && !requested.isBlank()) {
            return requested;
        }
        return mostCommon(items, Item::getSeason);
    }

    private String resolveOccasion(List<Item> items, String requested) {
        if (requested != null && !requested.isBlank()) {
            return requested;
        }
        return mostCommon(items, Item::getStyle);
    }

    private String buildRationale(String season, String occasion, int pickedCount, int totalCount) {
        StringBuilder sb = new StringBuilder("Picked pieces that align with ");
        sb.append(season == null ? "any season" : season.toLowerCase());
        sb.append(" and ");
        sb.append(occasion == null ? "a versatile style" : occasion.toLowerCase());
        sb.append(", balancing season/occasion matches, neutral colors, and solid patterns. ");
        if (pickedCount < 4) {
            sb.append("Only found ").append(pickedCount).append(" of 4 items from ").append(totalCount).append(" available.");
        } else {
            sb.append("Returned a balanced set of four items.");
        }
        return sb.toString();
    }

    private String canonicalType(String type) {
        if (type == null) return "other";
        String t = type.trim().toLowerCase();
        if (t.contains("dress") || t.contains("gown") || t.contains("romper") || t.contains("jumpsuit")) return "onepiece";
        if (t.contains("top") || t.contains("shirt") || t.contains("tee") || t.contains("hoodie") || t.contains("sweater")) return "top";
        if (t.contains("bottom") || t.contains("pant") || t.contains("jean") || t.contains("skirt") || t.contains("short") || t.contains("trouser")) return "bottom";
        if (t.contains("shoe") || t.contains("sneaker") || t.contains("boot")) return "shoes";
        if (t.contains("accessory") || t.contains("belt") || t.contains("tie") || t.contains("hat")) return "accessory";
        return "other";
    }

    private int scoreItem(Item item, String season, String occasion) {
        int score = 0;
        if (season != null && item.getSeason() != null && item.getSeason().equalsIgnoreCase(season)) score += 3;
        if (matchesOccasion(item, occasion)) score += 3;
        if (matchesWeather(item, season)) score += 2;
        if (isNeutralColor(item.getColor())) score += 1;
        if (isSolidPattern(item.getPattern())) score += 1;
        return score;
    }

    private boolean matchesOccasion(Item item, String occasion) {
        if (occasion == null || occasion.isBlank()) return true;
        String lowered = occasion.toLowerCase();

        // Primary style match
        String style = item.getStyle();
        if (style != null && style.toLowerCase().contains(lowered)) return true;

        // Broader keywords by occasion family
        String material = item.getMaterial() == null ? "" : item.getMaterial().toLowerCase();
        String type = item.getType() == null ? "" : item.getType().toLowerCase();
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
                // Unknown occasion: treat as soft pass
                return true;
            }
        }
        return false;
    }

    private boolean matchesWeather(Item item, String season) {
        // Use stored weather if present; optionally align with season when weather is missing
        String weather = item.getWeather();
        if (weather == null || weather.isBlank()) return true;
        if (season == null || season.isBlank()) return true;
        String w = weather.toLowerCase();
        String s = season.toLowerCase();
        // Rough mapping; better if caller passes explicit weather signal later
        return switch (s) {
            case "winter" -> w.contains("cold") || w.contains("snow") || w.contains("chilly");
            case "summer" -> w.contains("hot") || w.contains("warm");
            case "spring" -> w.contains("mild") || w.contains("rain") || w.contains("breezy") || w.contains("cool");
            case "fall", "autumn" -> w.contains("cool") || w.contains("wind") || w.contains("rain");
            default -> true;
        };
    }

    private boolean isNeutralColor(String color) {
        if (color == null) return false;
        String c = color.toLowerCase();
        return NEUTRAL_COLORS.stream().anyMatch(c::contains);
    }

    private boolean isSolidPattern(String pattern) {
        if (pattern == null) return false;
        String p = pattern.toLowerCase();
        return p.contains("solid") || p.contains("plain") || p.contains("none");
    }

    private String mostCommon(List<Item> items, Function<Item, String> extractor) {
        Map<String, Long> freq = items.stream()
                .map(extractor)
                .filter(Objects::nonNull)
                .map(String::trim)
                .filter(s -> !s.isBlank())
                .map(String::toLowerCase)
                .collect(Collectors.groupingBy(Function.identity(), Collectors.counting()));

        return freq.entrySet().stream()
                .max(Map.Entry.comparingByValue())
                .map(Map.Entry::getKey)
                .orElse(null);
    }

    public record OutfitRecommendation(Long userId, String season, String occasion, List<Item> items, String rationale) {}

    private boolean containsType(List<Item> items, String targetType) {
        return items.stream().anyMatch(i -> canonicalType(i.getType()).equals(targetType));
    }
}
