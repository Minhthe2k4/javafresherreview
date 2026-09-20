package com.ecommerce.sb_ecommerce.controller;

import com.ecommerce.sb_ecommerce.config.AppConstants;
import com.ecommerce.sb_ecommerce.model.Category;
import com.ecommerce.sb_ecommerce.payload.CategoryDTO;
import com.ecommerce.sb_ecommerce.payload.CategoryResponse;
import com.ecommerce.sb_ecommerce.service.CategoryService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
public class CategoryController {

    private final CategoryService categoryService;

    public CategoryController(CategoryService categoryService) {
        this.categoryService = categoryService;
    }

    //@GetMapping("/api/public/categories")
    //Another way
//    @RequestMapping(value = "/public/categories", method = RequestMethod.GET)
//    public ResponseEntity<List<Category>> getAllCategories() {
//        return new ResponseEntity<>(categoryService.getAllCategories(), HttpStatus.OK);
//    }


    //Using DTO
//    @RequestMapping(value = "/public/categories", method = RequestMethod.GET)
//    public ResponseEntity<CategoryResponse> getAllCategories() {
//        return new ResponseEntity<>(categoryService.getAllCategoriesAvailable(), HttpStatus.OK);
//    }


    //Using DTO and Pagination
    @Tag(name = "Category APIs", description = "API for managing categories") //Use in the method level, helping group the swagger APIs under named sections
    @Operation(summary = "Get all category", description = "API to get all categories") //Add further information about API
    @GetMapping(value = "/public/categories")
    public ResponseEntity<CategoryResponse> getAllCategories(
            @RequestParam(name = "pageNumber", defaultValue = AppConstants.PAGE_NUMBER, required = false) Integer pageNumber,
            @RequestParam(name = "pageSize", defaultValue = AppConstants.PAGE_SIZE, required = false) Integer pageSize,
            @RequestParam(name = "sortBy", defaultValue = AppConstants.SORT_CATEGORIES_BY, required = false) String sortBy,
            @RequestParam(name = "sortOrder", defaultValue = AppConstants.SORT_CATEGORIES_DIRECTION, required = false) String sortOrder
    ) {
        return new ResponseEntity<>(categoryService.getAllCategoriesAvailable(pageNumber, pageSize, sortBy, sortOrder), HttpStatus.OK);
    }

//    @PostMapping("/public/categories") //Insert @Valid is to ensure that when category is requested with validation(valid according to the model)
//    public ResponseEntity<String> createCategory(@Valid @RequestBody Category category) {
//        String status = categoryService.createCategory(category);
//        return new ResponseEntity<>(status, HttpStatus.OK);
//    }

    //Use DTO
    @Tag(name = "Category APIs", description = "API for managing categories") //Use in the method level, helping group the swagger APIs under named sections
    @Operation(summary = "Create a category", description = "API to create a category") //Add further information about API
    @ApiResponses({
            @ApiResponse(responseCode = "200", description = "Category is created successfully"),
            @ApiResponse(responseCode = "400", description = "Invalid input", content = @Content),
            @ApiResponse(responseCode = "500", description = "Internal server error", content = @Content)
    })
    @PostMapping("/public/categories") //Insert @Valid is to ensure that when category is requested with validation(valid according to the model)
    public ResponseEntity<CategoryDTO> createCategory(@Valid @RequestBody CategoryDTO categoryDTO) {
        CategoryDTO categoryByUsingDTO = categoryService.createCategoryByUsingDTO(categoryDTO);
        return new ResponseEntity<>(categoryByUsingDTO, HttpStatus.OK);
    }


//    @DeleteMapping("/admin/categories/{categoryId}")
//    public ResponseEntity<String> deleteCategory(@PathVariable Long categoryId) {
//            String status = categoryService.deleteCategory(categoryId);
//            return new ResponseEntity<>(status, HttpStatus.OK);
//    }


    //Using DTO
    //@Parameter is used to describe detailedly the param in spring docs
    @DeleteMapping("/admin/categories/{categoryId}")
    public ResponseEntity<CategoryDTO> deleteCategory(@Parameter(description = "Category that you want to delete") @PathVariable Long categoryId) {
        CategoryDTO categoryDTO = categoryService.deleteCategoryByDTO(categoryId);
        return new ResponseEntity<>(categoryDTO, HttpStatus.OK);
    }

//    @PutMapping("/public/categories/{categoryId}") //@RequestParam will help to assign categoryName in this form: PUT /api/public/categories/1?categoryName=Shoes
//    public ResponseEntity<String> updateCategory(@Valid @PathVariable Long categoryId, @RequestBody Category category) {
//            String status = categoryService.updateCategory(categoryId, category);
//            return new ResponseEntity<>(status, HttpStatus.OK);
//    }


    //Using DTO
    @PutMapping("/public/categories/{categoryId}") //@RequestParam will help to assign categoryName in this form: PUT /api/public/categories/1?categoryName=Shoes
    public ResponseEntity<CategoryDTO> updateCategory(@Valid @PathVariable Long categoryId, @RequestBody CategoryDTO categoryDTO) {
            CategoryDTO categoryByUsingDTO = categoryService.updateCategoryByDTO(categoryId, categoryDTO);
            return new ResponseEntity<>(categoryByUsingDTO, HttpStatus.OK);
    }


    //If you want to set "message" as optional. set required = false
    //@RequestParam is an annotation allowing you to request parameters from the URL
//    @GetMapping("/echo") //Result in the URL: localhost:8080/echo?message="sth you want to add"
//    public ResponseEntity<String> echoMessage(@RequestParam(name = "message", required = false) String message) {
//        return new ResponseEntity<>("Echo message: " + message, HttpStatus.OK);
//    }


}
