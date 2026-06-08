package com.example.outfit.service.rules;

import com.example.outfit.domain.Item;
import com.example.outfit.domain.Outfit;
import org.junit.jupiter.api.Test;

import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;

class SimpleRuleEngineTest {

    private final SimpleRuleEngine engine = new SimpleRuleEngine();

    @Test
    void allowsOnePieceWithShoesAsComplete() {
        var dress = item("dress", "summer", "cotton", "solid", "casual");
        var shoes = item("shoes", "summer", "leather", "solid", "casual");

        boolean ok = engine.evaluateOutfit(new Outfit(), List.of(dress, shoes), new RuleEngine.RuleContext(null, null));

        assertThat(ok).isTrue();
    }

    @Test
    void enforcesSeasonMajority() {
        var winterTop = item("top", "winter", "wool", "solid", "formal");
        var springBottom = item("bottom", "spring", "cotton", "solid", "casual");
        var springShoes = item("shoes", "spring", "leather", "solid", "casual");

        boolean ok = engine.evaluateOutfit(new Outfit(), List.of(winterTop, springBottom, springShoes), new RuleEngine.RuleContext("winter", null));

        assertThat(ok).isFalse();
    }

    @Test
    void unknownOccasionDoesNotFail() {
        var top = item("top", "fall", "wool", "solid", "smart-casual");
        var bottom = item("bottom", "fall", "cotton", "solid", "smart-casual");
        var shoes = item("shoes", "fall", "leather", "solid", "smart-casual");

        boolean ok = engine.evaluateOutfit(new Outfit(), List.of(top, bottom, shoes), new RuleEngine.RuleContext(null, "festival-night"));

        assertThat(ok).isTrue();
    }

    private static Item item(String type, String season, String material, String pattern, String style) {
        Item i = new Item();
        i.setType(type);
        i.setSeason(season);
        i.setMaterial(material);
        i.setPattern(pattern);
        i.setStyle(style);
        i.setColor("black");
        i.setName(type);
        i.setWeather("mild");
        i.setPhotoUrl("http://example.com/" + type);
        return i;
    }
}
