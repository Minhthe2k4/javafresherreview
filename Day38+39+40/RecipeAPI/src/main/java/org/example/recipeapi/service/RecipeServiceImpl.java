package org.example.recipeapi.service;

import org.example.recipeapi.exception.ApiException;
import org.example.recipeapi.exception.ResourceNotFoundException;
import org.example.recipeapi.model.Recipe;
import org.example.recipeapi.payload.RecipeDTO;
import org.example.recipeapi.repository.RecipeRepository;
import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class RecipeServiceImpl implements RecipeService{

    @Autowired
    private RecipeRepository recipeRepository;

    @Autowired
    private ModelMapper modelMapper;

    @Override
    public RecipeDTO createRecipe(RecipeDTO recipeDTO) {
        Recipe recipe = modelMapper.map(recipeDTO, Recipe.class);
        Recipe foundRecipe = recipeRepository.findByTitle(recipe.title);

        if(foundRecipe != null) {
            throw new ApiException("Recipe existed");
        }

        recipeRepository.save(recipe);

        return modelMapper.map(recipe, RecipeDTO.class);
    }

    @Override
    public List<RecipeDTO> getAllRecipes() {
        List<Recipe> recipeList = recipeRepository.findAll();

        List<RecipeDTO> recipeDTOList = recipeList.stream()
                .map(recipe -> {
                    return modelMapper.map(recipe, RecipeDTO.class);
                }).toList();

        return recipeDTOList;
    }

    @Override
    public List<RecipeDTO> getRecipesByCategory(String category) {
        List<Recipe> foundRecipeList = recipeRepository.findByCategory(category);

        if(foundRecipeList.isEmpty()) {
            throw new ResourceNotFoundException("Recipe", "Category", category);
        }

        List<RecipeDTO> recipeDTOList = foundRecipeList.stream()
                .map(recipe -> {
                    return modelMapper.map(recipe, RecipeDTO.class);
                }).toList();

        return recipeDTOList;
    }

    @Override
    public RecipeDTO findRecipeById(Long id) {
        Recipe foundRecipeById = recipeRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Recipe", "RecipeId", id));

        return modelMapper.map(foundRecipeById, RecipeDTO.class);
    }

    @Override
    public List<RecipeDTO> getRecipesByRating(Integer rating) {
        List<Recipe> foundRecipeByRating = recipeRepository.findByRating(rating);

        if(foundRecipeByRating.isEmpty()) {
            throw new ResourceNotFoundException("Recipe", "Rating", String.valueOf(rating));
        }

        List<RecipeDTO> recipeDTOList = foundRecipeByRating.stream()
                .map(recipe -> {
                    RecipeDTO recipeDTO = modelMapper.map(recipe, RecipeDTO.class);
                    return recipeDTO;
                }).toList();

        return recipeDTOList;
    }

    @Override
    public List<RecipeDTO> getRecipesByCategoryAndRating(String category, Integer rating) {
        List<Recipe> foundRecipeByCategoryAndRating = recipeRepository.findRecipeByCategoryAndRating(category, rating);

        if(foundRecipeByCategoryAndRating.isEmpty()) {
            throw new ResourceNotFoundException("Recipe", "Category", category, "Rating", rating.longValue());
        }

        List<RecipeDTO> recipeDTOList = foundRecipeByCategoryAndRating.stream()
                .map(recipe -> {
                    RecipeDTO recipeDTO = modelMapper.map(recipe, RecipeDTO.class);
                    return recipeDTO;
                }).toList();

        return recipeDTOList;

    }
}
