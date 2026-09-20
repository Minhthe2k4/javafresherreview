package com.ecommerce.sb_ecommerce.repository;

import com.ecommerce.sb_ecommerce.model.Category;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;


//JpaRepository<Entity, Type of Id>
@Repository
public interface CategoryRepository extends JpaRepository<Category, Long> {
    Category findByCategoryName(String categoryName);


}
