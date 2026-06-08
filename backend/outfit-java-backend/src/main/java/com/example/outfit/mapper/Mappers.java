package com.example.outfit.mapper;

import com.example.outfit.domain.Item;
import com.example.outfit.domain.Outfit;
import com.example.outfit.domain.User;
import com.example.outfit.domain.UserRole;
import com.example.outfit.dto.ItemDtos.ItemRes;
import com.example.outfit.dto.OutfitDtos.OutfitRes;
import com.example.outfit.dto.UserDtos.UserRes;

import java.util.List;

public class Mappers {
    public static UserRes toRes(User u) {
        UserRole role = u.getRole() != null ? u.getRole() : UserRole.USER;
        return new UserRes(u.getId(), u.getEmail(), u.getDisplayName(), role);
    }
    public static ItemRes toRes(Item i) {
        return new ItemRes(i.getId(), i.getUser().getId(), i.getName(), i.getType(), i.getColor(), i.getSeason(), i.getWeather(), i.getMaterial(), i.getPattern(), i.getStyle(), i.getPhotoUrl());
    }
    public static OutfitRes toRes(Outfit o) {
        List<Long> ids = o.getItems().stream().map(Item::getId).toList();
        return new OutfitRes(o.getId(), o.getUser().getId(), o.getTitle(), o.getOccasion(), ids);
    }
}
