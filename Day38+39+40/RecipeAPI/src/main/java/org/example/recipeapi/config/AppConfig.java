package org.example.recipeapi.config;

import org.example.recipeapi.model.Recipe;
import org.example.recipeapi.repository.RecipeRepository;
import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.ui.ModelMap;

import java.util.ArrayList;
import java.util.List;

@Configuration
public class AppConfig {

    private static final long serialVersionId = 1L;

    @Autowired
    private RecipeRepository recipeRepository;

    @Bean
    public ModelMapper modelMapper() {
        return new ModelMapper();
    }

    @Bean
    public CommandLineRunner initData() {
        return args -> {
            List<Recipe> recipes = new ArrayList<>();

            Recipe recipe1 = new Recipe("Sticky rice", "Rice", 5);
            Recipe recipe2 = new Recipe("Com tam", "Rice", 4);
            Recipe recipe3 = new Recipe("Instant noodles", "Instant food", 3);
            Recipe recipe4 = new Recipe("fried chicken wings", "Chicken", 5);
            Recipe recipe5 = new Recipe("Mien xao thap cam", "Mien", 4);

            recipes.add(recipe1);
            recipes.add(recipe2);
            recipes.add(recipe3);
            recipes.add(recipe4);
            recipes.add(recipe5);

            recipeRepository.saveAll(recipes);

        };
    }
}
