package com.example.outfit.service;

import com.example.outfit.domain.Item;
import com.example.outfit.domain.User;
import com.example.outfit.repo.ItemRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.time.Instant;
import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class RecommendationServiceTest {

    @Mock
    ItemRepository itemRepository;

    @Mock
    UserService userService;

    @InjectMocks
    RecommendationService recommendationService;

    @Test
    void picksHighestScoringPerTypeAndFillsOnePieceWhenMissingTopOrBottom() {
        User user = user(1L);
        when(userService.getOrThrow(1L)).thenReturn(user);

        Item dress = item("Floral Dress", "dress", "cream", "spring", "mild", "cotton", "solid", "casual", Instant.parse("2024-03-01T00:00:00Z"), 1L);
        Item shoes = item("Sandals", "shoes", "tan", "spring", "warm", "leather", "plain", "casual", Instant.parse("2024-03-02T00:00:00Z"), 2L);
        Item accessory = item("Straw Hat", "accessory", "beige", "spring", "warm", "straw", "plain", "casual", Instant.parse("2024-03-03T00:00:00Z"), 3L);

        when(itemRepository.findByUser(user)).thenReturn(List.of(dress, shoes, accessory));

        var rec = recommendationService.recommendOutfit(1L, "spring", "casual");

        assertThat(rec.items()).contains(dress, shoes, accessory);
        assertThat(rec.items().size()).isEqualTo(3); // one-piece + shoes + accessory
        assertThat(rec.rationale()).contains("spring").contains("casual");
    }

    @Test
    void prioritizesOccasionSeasonAndWeatherMatches() {
        User user = user(2L);
        when(userService.getOrThrow(2L)).thenReturn(user);

        Item formalTop = item("Blazer", "blazer top", "navy", "winter", "cold", "wool", "solid", "formal", Instant.parse("2024-01-01T00:00:00Z"), 10L);
        Item summerFormalTop = item("Blazer", "blazer top", "navy", "summer", "warm", "wool", "solid", "formal", Instant.parse("2024-01-01T00:00:00Z"), 10L);
        Item casualTop = item("Tee", "t-shirt", "red", "winter", "cold", "cotton", "solid", "casual", Instant.parse("2024-01-02T00:00:00Z"), 11L);
        Item trousers = item("Trousers", "trouser bottom", "black", "winter", "cold", "wool", "solid", "formal", Instant.parse("2024-01-03T00:00:00Z"), 12L);
        Item dressShoes = item("Oxfords", "dress shoes", "black", "winter", "cold", "leather", "solid", "formal", Instant.parse("2024-01-04T00:00:00Z"), 13L);
        Item tie = item("Tie", "accessory", "navy", "winter", "cold", "silk", "solid", "formal", Instant.parse("2024-01-05T00:00:00Z"), 14L);

        when(itemRepository.findByUser(user)).thenReturn(List.of(formalTop, summerFormalTop, casualTop, trousers, dressShoes, tie));

        var rec = recommendationService.recommendOutfit(2L, "winter", "formal");

        assertThat(rec.items()).contains(formalTop); // higher score than casualTop
        assertThat(rec.items()).contains(trousers, dressShoes, tie);
        assertThat(rec.items()).doesNotContain(summerFormalTop);
        assertThat(rec.items().size()).isEqualTo(4);
    }

    @Test
    void noItemsTest() {
        User user = user(2L); 
        when(userService.getOrThrow(2L)).thenReturn(user);
        
        var rec = recommendationService.recommendOutfit(2L, "winter", "formal");

        assertThat(rec.items().size()).isEqualTo(0);
        assertThat(rec.rationale()).isEqualTo("No items available to build a recommendation.");
        
    }

    private static User user(Long id) {
        User u = new User();
        u.setId(id);
        u.setEmail("user" + id + "@example.com");
        u.setPassword("pw");
        return u;
    }

    private static Item item(String name,
                             String type,
                             String color,
                             String season,
                             String weather,
                             String material,
                             String pattern,
                             String style,
                             Instant createdAt,
                             Long id) {
        Item i = new Item();
        i.setId(id);
        i.setName(name);
        i.setType(type);
        i.setColor(color);
        i.setSeason(season);
        i.setWeather(weather);
        i.setMaterial(material);
        i.setPattern(pattern);
        i.setStyle(style);
        i.setPhotoUrl("http://example.com/" + id + ".jpg");
        i.setCreatedAt(createdAt);
        return i;
    }
}
