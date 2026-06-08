package com.example.outfit.domain;

import jakarta.persistence.*;

import java.time.Instant;

@Entity
@Table(name = "items")
public class Item {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(optional = false, fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id")
    private User user;

    @Column(nullable = false)
    private String name;

    @Column(nullable = false)
    private String type;   // top, bottom, shoes, accessory

    @Column(nullable = false)
    private String color;

    @Column(nullable = false)
    private String season; // spring, summer, fall, winter

    @Column(nullable = false)
    private String weather;

    @Column(nullable = false)
    private String material;

    @Column(nullable = false)
    private String pattern;

    @Column(nullable = false)
    private String style;

    @Column(nullable = false)
    private String photoUrl;

    @Column(nullable = false)
    private Instant createdAt = Instant.now();

    public Item() {}

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public User getUser() { return user; }
    public void setUser(User user) { this.user = user; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getType() { return type; }
    public void setType(String type) { this.type = type; }

    public String getColor() { return color; }
    public void setColor(String color) { this.color = color; }

    public String getSeason() { return season; }
    public void setSeason(String season) { this.season = season; }

    public String getWeather() { return weather; }
    public void setWeather(String weather) { this.weather = weather; }

    public String getMaterial() { return material; }
    public void setMaterial(String material) { this.material = material; }

    public String getPattern() { return pattern; }
    public void setPattern(String pattern) { this.pattern = pattern; }

    public String getStyle() { return style; }
    public void setStyle(String style) { this.style = style; }

    public String getPhotoUrl() { return photoUrl; }
    public void setPhotoUrl(String photoUrl) { this.photoUrl = photoUrl; }

    public Instant getCreatedAt() { return createdAt; }
    public void setCreatedAt(Instant createdAt) { this.createdAt = createdAt; }
}
