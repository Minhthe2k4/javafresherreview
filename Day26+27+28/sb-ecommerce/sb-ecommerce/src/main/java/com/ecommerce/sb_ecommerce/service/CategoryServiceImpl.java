package com.ecommerce.sb_ecommerce.service;

import com.ecommerce.sb_ecommerce.exceptions.APIException;
import com.ecommerce.sb_ecommerce.exceptions.ResourceNotFoundException;
import com.ecommerce.sb_ecommerce.model.Category;
import com.ecommerce.sb_ecommerce.payload.CategoryDTO;
import com.ecommerce.sb_ecommerce.payload.CategoryResponse;
import com.ecommerce.sb_ecommerce.repository.CategoryRepository;
import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;


import java.util.List;

@Service
public class CategoryServiceImpl implements CategoryService {

//    Challenge: way 1
//    Random random = new Random();

//    private ArrayList<Category> categoryList = new ArrayList<>();

//    Challenge: way 2
//    private Long nextId = 1L;

    @Autowired
    private CategoryRepository categoryRepository;

    @Autowired
    private ModelMapper modelMapper;


    @Override
    public List<Category> getAllCategories() {
        List<Category> categories =  categoryRepository.findAll();
        if(categories.isEmpty()) {
            throw new APIException("No category available");
        }
        return categories;
    }

    //Using DTO
//    @Override
//    public CategoryResponse getAllCategoriesAvailable() {
//
//        List<Category> categories = categoryRepository.findAll();
//        if(categories.isEmpty()) {
//            throw new APIException("No category available");
//        }
//
//        //Maping every value in Category to CategoryDTO
//        List<CategoryDTO> categoryDTOList = categories.stream()
//                .map(category -> modelMapper.map(category, CategoryDTO.class))
//                .toList();
//
//        //Put it into List
//        CategoryResponse categoryResponse = new CategoryResponse();
//        categoryResponse.setContent(categoryDTOList);
//
//        return categoryResponse;
//    }


    //Using DTO and Pagination
    @Override
    public CategoryResponse getAllCategoriesAvailable(Integer pageNumber, Integer pageSize, String sortBy, String sortOrder) {

        //Implement sort
        Sort sortByAndOrder = sortOrder.equalsIgnoreCase("asc")
                ? Sort.by(sortBy).ascending()
                : Sort.by(sortBy).descending();


        //Pageable is an interface representing the request for a specific page of data
        // from the database
        Pageable pageDetails = PageRequest.of(pageNumber, pageSize, sortByAndOrder);
        Page<Category> categoryPage = categoryRepository.findAll(pageDetails);


        List<Category> categories = categoryPage.getContent();

        if(categories.isEmpty()) {
            throw new APIException("No category available");
        }

        //Maping every value in Category to CategoryDTO
        List<CategoryDTO> categoryDTOList = categories.stream()
                .map(category -> modelMapper.map(category, CategoryDTO.class))
                .toList();

        //Put it into List
        CategoryResponse categoryResponse = new CategoryResponse();

        //Set other values
        categoryResponse.setContent(categoryDTOList);
        categoryResponse.setPageNumber(categoryPage.getNumber());
        categoryResponse.setPageSize(categoryPage.getSize());
        categoryResponse.setTotalElements(categoryPage.getTotalElements());
        categoryResponse.setTotalPages(categoryPage.getTotalPages());
        categoryResponse.setLastPage(categoryPage.isLast());
        categoryResponse.setSortBy(sortBy);
        categoryResponse.setSortOrder(sortOrder);

        return categoryResponse;
    }

    @Override
    public String createCategory(Category category) {
//        Long categoryId = random.nextLong();
//        category.setCategoryId(nextId++);
        Category savedCategory = categoryRepository.findByCategoryName(category.getCategoryName());
         if (savedCategory != null) {
             throw new APIException("Category with the name " + category.getCategoryName() + " already exists");
         }

        categoryRepository.save(category);
        return "Added category successfully";
    }

    @Override
        public CategoryDTO createCategoryByUsingDTO(CategoryDTO categoryDTO) {
        Category category = modelMapper.map(categoryDTO, Category.class);

        Category categoryFromDatabase = categoryRepository.findByCategoryName(category.getCategoryName());
        if (categoryFromDatabase != null) {
            throw new APIException("Category with the name " + category.getCategoryName() + " already exists");
        }

        Category savedCategory = categoryRepository.save(category);

         return modelMapper.map(savedCategory, CategoryDTO.class);
    }


    @Override
    public String deleteCategory(Long categoryId) {
//        List<Category> categories = categoryRepository.findAll();
//        Category category = categories.stream()
//                .filter(list -> list.getCategoryId().equals(categoryId))
//                .findFirst()
//                //Help to appear accurately the status code when you test with Postman
//                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Category not found"));
//
//        categoryRepository.delete(category);

        Category foundCategory = categoryRepository.findById(categoryId)
//                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Category not found"));
                  .orElseThrow(() -> new ResourceNotFoundException("Category", "CategoryId", categoryId));

        categoryRepository.delete(foundCategory);
        return "Category with categoryId: " + foundCategory.getId() + " deleted successfully";
    }


    @Override
    public CategoryDTO deleteCategoryByDTO(Long categoryId) {
        Category findCategoryInDatabase = categoryRepository.findById(categoryId)
                .orElseThrow(() -> new ResourceNotFoundException("Category", "CategoryId", categoryId));

        categoryRepository.delete(findCategoryInDatabase);

        return modelMapper.map(findCategoryInDatabase, CategoryDTO.class);
    }

    //Optional helps to prevent "NullPointer"

    @Override
    public String updateCategory(Long categoryId, Category category) {

        // Old way: List<Category> categories = categoryRepository.findAll();
        //Optional<T> is an object container sigifying the existance or non-existance of an object
//        Optional<Category> optionalCategory = categories.stream()
//                .filter(list -> list.getCategoryId().equals(categoryId))
//                .findFirst();

//        if(optionalCategory.isPresent()) {
//            Category foundCategory = optionalCategory.get();
//            foundCategory.setCategoryName(category.getCategoryName());
//            Category categorySave = categoryRepository.save(foundCategory);
//            return "Category with category " + categorySave.getCategoryId() + " successfully";
//        } else {
//            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Category not found");
//        }

        //Optimization way
        Category foundCategory = categoryRepository.findById(categoryId)
//                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Category not found"));
        .orElseThrow(() -> new ResourceNotFoundException("Category", "CategoryId", categoryId));


        foundCategory.setCategoryName(category.getCategoryName());
        categoryRepository.save(foundCategory);
        return "Category with category " + foundCategory.getId() + " successfully";
    }

    @Override
    public CategoryDTO updateCategoryByDTO(Long categoryId, CategoryDTO categoryDTO) {
        Category category = modelMapper.map(categoryDTO, Category.class);

        Category findCategoryInDatabase = categoryRepository.findById(categoryId)
                .orElseThrow(() -> new ResourceNotFoundException("Category", "CategoryId", categoryId));

        category.setId(categoryId);
        Category savedCategoryByDTO = categoryRepository.save(category);

        return modelMapper.map(savedCategoryByDTO, CategoryDTO.class);

    }
}
