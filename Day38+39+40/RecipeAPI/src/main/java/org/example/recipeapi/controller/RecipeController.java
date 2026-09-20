package org.example.recipeapi.controller;

import jakarta.validation.Valid;
import org.example.recipeapi.payload.RecipeDTO;
import org.example.recipeapi.service.RecipeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
public class RecipeController {

    @Autowired
    private RecipeService recipeService;

    @PostMapping("/recipes")
    public ResponseEntity<?> createRecipe(@Valid @RequestBody RecipeDTO recipeDTO) {
        RecipeDTO recipe = recipeService.createRecipe(recipeDTO);
        return new ResponseEntity<>(recipe, HttpStatus.CREATED);
    }


    @GetMapping("/recipes")
    public ResponseEntity<?> getAllRecipes(
            @RequestParam(name = "category", required = false) String category,
            @RequestParam(name = "rating", required = false) Integer rating) {

        if (category != null && rating != null) {
            return new ResponseEntity<>(recipeService.getRecipesByCategoryAndRating(category, rating), HttpStatus.OK);
        } else if (category != null) {
            return new ResponseEntity<>(recipeService.getRecipesByCategory(category), HttpStatus.OK);
        } else if (rating != null) {
            return new ResponseEntity<>(recipeService.getRecipesByRating(rating), HttpStatus.OK);
        }
        return new ResponseEntity<>(recipeService.getAllRecipes(), HttpStatus.OK);
    }


    @GetMapping("/recipes/{id}")
    public ResponseEntity<?> getRecipeById(@PathVariable Long id) {
        RecipeDTO foundRecipe = recipeService.findRecipeById(id);
        return new ResponseEntity<>(foundRecipe, HttpStatus.OK);
    }


}
