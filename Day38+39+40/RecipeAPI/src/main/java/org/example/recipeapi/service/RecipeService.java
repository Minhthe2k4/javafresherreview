package org.example.recipeapi.service;


import org.example.recipeapi.payload.RecipeDTO;

import java.util.List;

public interface RecipeService {
    RecipeDTO createRecipe(RecipeDTO recipeDTO);

    List<RecipeDTO> getAllRecipes();

    List<RecipeDTO> getRecipesByCategory(String category);

    RecipeDTO findRecipeById(Long id);

    List<RecipeDTO> getRecipesByRating(Integer rating);

    List<RecipeDTO> getRecipesByCategoryAndRating(String category, Integer rating);
}
