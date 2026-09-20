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
                
                Category homeAppliances = new Category();
                homeAppliances.setCategoryName("Home Appliances");

                Category books = new Category();
                books.setCategoryName("Books");

                categoryRepository.saveAll(List.of(electronics, clothing, homeAppliances, books));

                if (productRepository.count() == 0) {
                    java.util.List<Product> products = new java.util.ArrayList<>();
                    java.util.Random random = new java.util.Random();
                    
                    String[] phoneBrands = {"Apple iPhone", "Samsung Galaxy", "Xiaomi Mobile", "Oppo", "Vivo"};
                    String[] phoneModels = {"Pro Max", "Ultra", "Lite", "Plus", "Pro", "Standard Edition"};
                    
                    String[] clothTypes = {"T-Shirt", "Jeans", "Jacket", "Sweater", "Sneakers", "Polo"};
                    String[] clothBrands = {"Nike", "Adidas", "Zara", "H&M", "Puma"};
                    
                    String[] applianceTypes = {"Microwave", "Refrigerator", "Washing Machine", "Air Conditioner", "Blender"};
                    String[] applianceBrands = {"Samsung", "LG", "Panasonic", "Sony", "Toshiba"};

                    String[] bookCategories = {"Science Fiction", "Self-help", "Programming", "History", "Novel"};
                    String[] bookAuthors = {"J.K. Rowling", "James Clear", "Robert C. Martin", "Yuval Noah Harari", "George Orwell"};

                    // Generate Electronics
                    for (int i = 1; i <= 40; i++) {
                        String brand = phoneBrands[random.nextInt(phoneBrands.length)];
                        String model = phoneModels[random.nextInt(phoneModels.length)];
                        Product p = new Product();
                        p.setProductName(brand + " " + model + " " + (2020 + random.nextInt(5)));
                        p.setDescription("High-end smartphone with excellent camera, powerful processor, and long battery life. Manufactured by " + brand + ".");
                        double price = 300.0 + random.nextInt(900);
                        p.setPrice(price);
                        double discount = (double) random.nextInt(25); // 0-24% discount
                        p.setDiscount(discount);
                        p.setSpecialPrice(price - (price * (discount / 100)));
                        p.setImage("https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80");
                        p.setQuantity(10 + random.nextInt(90));
                        p.setCategory(electronics);
                        products.add(p);
                    }

                    // Generate Clothing
                    for (int i = 1; i <= 40; i++) {
                        String brand = clothBrands[random.nextInt(clothBrands.length)];
                        String type = clothTypes[random.nextInt(clothTypes.length)];
                        Product p = new Product();
                        p.setProductName(brand + " Premium " + type + " Original Classic");
                        p.setDescription("Comfortable, durable, and stylish " + type.toLowerCase() + " perfect for everyday active wear and casual outings.");
                        double price = 20.0 + random.nextInt(150);
                        p.setPrice(price);
                        double discount = (double) random.nextInt(35); // 0-34% discount
                        p.setDiscount(discount);
                        p.setSpecialPrice(price - (price * (discount / 100)));
                        p.setImage("https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80");
                        p.setQuantity(20 + random.nextInt(100));
                        p.setCategory(clothing);
                        products.add(p);
                    }

                    // Generate Home Appliances
                    for (int i = 1; i <= 30; i++) {
                        String brand = applianceBrands[random.nextInt(applianceBrands.length)];
                        String type = applianceTypes[random.nextInt(applianceTypes.length)];
                        Product p = new Product();
                        p.setProductName(brand + " " + type + " Smart Eco Plus");
                        p.setDescription("Energy-efficient " + type.toLowerCase() + " with smart connectivity features, quiet operation, and sleek modern design.");
                        double price = 150.0 + random.nextInt(800);
                        p.setPrice(price);
                        double discount = (double) random.nextInt(20); // 0-19% discount
                        p.setDiscount(discount);
                        p.setSpecialPrice(price - (price * (discount / 100)));
                        p.setImage("https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80");
                        p.setQuantity(5 + random.nextInt(40));
                        p.setCategory(homeAppliances);
                        products.add(p);
                    }

                    // Generate Books
                    for (int i = 1; i <= 20; i++) {
                        String genre = bookCategories[random.nextInt(bookCategories.length)];
                        String author = bookAuthors[random.nextInt(bookAuthors.length)];
                        Product p = new Product();
                        p.setProductName(genre + " Masterclass by " + author);
                        p.setDescription("An insightful and highly rated book in the " + genre + " category, written by best-selling author " + author + ".");
                        double price = 10.0 + random.nextInt(40);
                        p.setPrice(price);
                        double discount = (double) random.nextInt(15); // 0-14% discount
                        p.setDiscount(discount);
                        p.setSpecialPrice(price - (price * (discount / 100)));
                        p.setImage("https://images.unsplash.com/photo-1544947950-fa07a98d237f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80");
                        p.setQuantity(30 + random.nextInt(70));
                        p.setCategory(books);
                        products.add(p);
                    }

                    productRepository.saveAll(products);
                }
            }
        };
    }
}
