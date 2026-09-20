package org.example.recipeapi.payload;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class RecipeDTO {

    public Long id;

    @NotBlank(message = "Title cannot blank")
    public String title;

    @NotBlank(message = "Category cannot blank")
    public String category;

    @NotNull(message = "Rating cannot blank")
    @Min(value = 1, message = "Rating must be equal or greater than 1")
    @Max(value = 5, message = "Rating must be equal or lower than 5")
    public Integer rating;
}
