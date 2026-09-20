package com.ecommerce.sb_ecommerce.payload;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;


@Data
@NoArgsConstructor
@AllArgsConstructor
public class CategoryDTO {
    @Schema(description = "Category Id", example = "101") //used to describe the property in spring doc
    private Long categoryId;

    @NotBlank(message = "Category name cannot be blank")
    @Size(min = 5, message = "Category name must contain at least 5 characters")
    private String categoryName;
}
