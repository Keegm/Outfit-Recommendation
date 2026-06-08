package com.example.outfit;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class CORS {

    @Bean
    public WebMvcConfigurer corsConfigurer() {
        return new WebMvcConfigurer() {
            @Override
            public void addCorsMappings(CorsRegistry registry) {
                registry.addMapping("/**")  // apply to all endpoints
                        .allowedOrigins("*") // allow any origin
                        .allowedMethods("*") // allow all HTTP methods (GET, POST, etc.)
                        .allowedHeaders("*") // allow all headers
                        .allowedOrigins("http://localhost:3000") // allow your React app origin
                        .allowedMethods("GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS") // allow specific methods
                        .allowCredentials(true); 
            }
        };
    }
}