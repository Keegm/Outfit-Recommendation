package com.example.outfit.web;

import com.example.outfit.domain.Item;
import com.example.outfit.dto.ItemDtos.CreateItemReq;
import com.example.outfit.dto.ItemDtos.ItemRes;
import com.example.outfit.dto.ItemDtos.UpdateItemReq;
import com.example.outfit.mapper.Mappers;
import com.example.outfit.service.ItemService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/items")
public class ItemController {
    private final ItemService itemService;

    public ItemController(ItemService itemService) {
        this.itemService = itemService;
    }

    @GetMapping
    public List<ItemRes> list(@RequestParam(required = false) Long userId,
                              @RequestParam(required = false) String type,
                              @RequestParam(required = false) String season) {
        return itemService.list(userId, type, season).stream().map(Mappers::toRes).toList();
    }

    @GetMapping("/{id}")
    public ItemRes get(@PathVariable Long id) {
        return Mappers.toRes(itemService.get(id));
    }

    @PostMapping
    public ItemRes create(@Valid @RequestBody CreateItemReq req) {
        Item it = itemService.create(req.userId(), req.name(), req.type(), req.color(), req.season(), req.weather(), req.material(), req.pattern(), req.style(), req.photoUrl());
        return Mappers.toRes(it);
    }

    @PatchMapping("/{id}")
    public ItemRes update(@PathVariable Long id, @Valid @RequestBody UpdateItemReq req) {
        Item it = itemService.update(id, req.name(), req.type(), req.color(), req.season(), req.weather(), req.material(), req.pattern(), req.style(), req.photoUrl());
        return Mappers.toRes(it);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        itemService.delete(id);
    }
}
