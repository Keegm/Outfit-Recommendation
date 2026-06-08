package com.example.outfit.repo;

import com.example.outfit.domain.Item;
import com.example.outfit.domain.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ItemRepository extends JpaRepository<Item, Long> {
    List<Item> findByUserAndTypeContainingIgnoreCaseAndSeasonContainingIgnoreCase(User user, String type, String season);
    List<Item> findByUser(User user);
}
