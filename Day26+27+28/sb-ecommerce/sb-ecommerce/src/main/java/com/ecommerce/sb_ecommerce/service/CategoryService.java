package com.ecommerce.sb_ecommerce.service;

import com.ecommerce.sb_ecommerce.model.Category;
import com.ecommerce.sb_ecommerce.payload.CategoryDTO;
import com.ecommerce.sb_ecommerce.payload.CategoryResponse;


import java.util.List;

public interface CategoryService {
     List<Category> getAllCategories(); //When not using DTO
     CategoryResponse getAllCategoriesAvailable(Integer pageNumber, Integer pageSize, String sortBy, String sortOrder);


     String createCategory(Category category);
     CategoryDTO createCategoryByUsingDTO(CategoryDTO categoryDTO);


     String deleteCategory(Long categoryId);
     CategoryDTO deleteCategoryByDTO(Long categoryId);


     String updateCategory(Long categoryId, Category category);
     CategoryDTO updateCategoryByDTO(Long categoryId, CategoryDTO categoryDTO);

}
