package com.ecommerce.sb_ecommerce.config;

import com.ecommerce.sb_ecommerce.model.Category;
import com.ecommerce.sb_ecommerce.model.Product;
import com.ecommerce.sb_ecommerce.repository.CategoryRepository;
import com.ecommerce.sb_ecommerce.repository.ProductRepository;
import org.modelmapper.ModelMapper;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.util.List;

@Configuration
public class AppConfig {

    @Bean //use to put ModelMapper in the ApplicationContext
    public ModelMapper modelMapper() {
        return new ModelMapper();
    }

    @Bean
    public CommandLineRunner initData(CategoryRepository categoryRepository, ProductRepository productRepository) {
        return args -> {
            if (categoryRepository.count() == 0) {
                Category electronics = new Category();
                electronics.setCategoryName("Electronics");

                Category clothing = new Category();
                clothing.setCategoryName("Clothing");

                categoryRepository.saveAll(List.of(electronics, clothing));

                if (productRepository.count() == 0) {
                    java.util.List<Product> products = new java.util.ArrayList<>();
                    for (int i = 1; i <= 300; i++) {
                        Product p = new Product();
                        // Product name should be at least 5 characters to pass validation
                        p.setProductName("Dummy Product " + i);
                        p.setDescription("Description for product " + i);
                        p.setPrice(10.0 + (i % 100));
                        p.setSpecialPrice(5.0 + (i % 50));
                        p.setQuantity(100 + i);
                        p.setCategory(i % 2 == 0 ? electronics : clothing);
                        products.add(p);
                    }
                    productRepository.saveAll(products);
                }
            }
        };
    }
}
