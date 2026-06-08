package com.example.outfit.service;

import com.example.outfit.domain.Item;
import com.example.outfit.domain.User;
import com.example.outfit.repo.ItemRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional
public class ItemService {
    private final ItemRepository itemRepo;
    private final UserService userService;

    public ItemService(ItemRepository itemRepo, UserService userService) {
        this.itemRepo = itemRepo;
        this.userService = userService;
    }

    public List<Item> list(Long userId, String type, String season) {
        if (userId == null) return itemRepo.findAll();
        User u = userService.getOrThrow(userId);
        if ((type == null || type.isBlank()) && (season == null || season.isBlank())) {
            return itemRepo.findByUser(u);
        }

        return itemRepo.findByUserAndTypeContainingIgnoreCaseAndSeasonContainingIgnoreCase(u, type == null ? "" : type, season == null ? "" : season);
    }

    public Item create(Long userId, String name, String type, String color, String season, String weather, String material, String pattern, String style, String photoUrl) {
        User u = userService.getOrThrow(userId);
        Item it = new Item();
        it.setUser(u);
        it.setName(name);
        it.setType(type);
        it.setColor(color);
        it.setSeason(season);
        it.setWeather(weather);
        it.setMaterial(material);
        it.setPattern(pattern);
        it.setStyle(style);
        it.setPhotoUrl(photoUrl);
        return itemRepo.save(it);
    }

    public Item update(Long id, String name, String type, String color, String season, String weather, String material, String pattern, String style, String photoUrl) {
        Item it = itemRepo.findById(id).orElseThrow(() -> new IllegalArgumentException("Item not found"));
        if (name != null) it.setName(name);
        if (type != null) it.setType(type);
        if (color != null) it.setColor(color);
        if (season != null) it.setSeason(season);
        if (weather != null) it.setWeather(weather);
        if (material != null) it.setMaterial(material);
        if (pattern != null) it.setPattern(pattern);
        if (style != null) it.setStyle(style);
        if (photoUrl != null) it.setPhotoUrl(photoUrl);
        return itemRepo.save(it);
    }

    public void delete(Long id) { itemRepo.deleteById(id); }

    public Item get(Long id) { return itemRepo.findById(id).orElseThrow(() -> new IllegalArgumentException("Item not found")); }
}
