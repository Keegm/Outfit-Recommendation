package com.example.outfit.repo;

import com.example.outfit.domain.Outfit;
import com.example.outfit.domain.User;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface OutfitRepository extends JpaRepository<Outfit, Long> {
    List<Outfit> findByUser(User user);

    @EntityGraph(attributePaths = {"items", "user"})
    Outfit findOneWithItemsById(Long id);
}
