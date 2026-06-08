package com.example.outfit.service;

import com.example.outfit.domain.Item;
import com.example.outfit.domain.Outfit;
import com.example.outfit.domain.User;
import com.example.outfit.repo.ItemRepository;
import com.example.outfit.repo.OutfitRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.HashSet;
import java.util.List;
import java.util.Set;

@Service
@Transactional
public class OutfitService {
    private final OutfitRepository outfitRepo;
    private final ItemRepository itemRepo;
    private final UserService userService;

    public OutfitService(OutfitRepository outfitRepo, ItemRepository itemRepo, UserService userService) {
        this.outfitRepo = outfitRepo;
        this.itemRepo = itemRepo;
        this.userService = userService;
    }

    public List<Outfit> list(Long userId) {
        if (userId == null) return outfitRepo.findAll();
        User u = userService.getOrThrow(userId);
        return outfitRepo.findByUser(u);
    }

    public Outfit get(Long id) {
        Outfit o = outfitRepo.findOneWithItemsById(id);
        if (o == null) throw new IllegalArgumentException("Outfit not found");
        return o;
    }

    public Outfit create(Long userId, String title, String occasion, List<Long> itemIds) {
        User u = userService.getOrThrow(userId);
        Outfit o = new Outfit();
        o.setUser(u);
        o.setTitle(title);
        o.setOccasion(occasion);
        if (itemIds != null && !itemIds.isEmpty()) {
            Set<Item> items = new HashSet<>(itemRepo.findAllById(itemIds));
            o.setItems(items);
        }
        return outfitRepo.save(o);
    }

    public Outfit update(Long id, String title, String occasion, List<Long> itemIds) {
        Outfit o = outfitRepo.findById(id).orElseThrow(() -> new IllegalArgumentException("Outfit not found"));
        if (title != null) o.setTitle(title);
        if (occasion != null) o.setOccasion(occasion);
        if (itemIds != null) {
            Set<Item> items = new HashSet<>(itemRepo.findAllById(itemIds));
            o.setItems(items);
        }
        return outfitRepo.save(o);
    }

    public void delete(Long id) { outfitRepo.deleteById(id); }
}