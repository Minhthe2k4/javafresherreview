package com.ecommerce.sb_ecommerce.config;

import com.ecommerce.sb_ecommerce.model.Category;
import com.ecommerce.sb_ecommerce.model.Address;
import com.ecommerce.sb_ecommerce.model.Cart;
import com.ecommerce.sb_ecommerce.model.CartItem;
import com.ecommerce.sb_ecommerce.model.Order;
import com.ecommerce.sb_ecommerce.model.OrderItem;
import com.ecommerce.sb_ecommerce.model.Payment;
import com.ecommerce.sb_ecommerce.model.Product;
import com.ecommerce.sb_ecommerce.model.User;
import com.ecommerce.sb_ecommerce.repository.AddressRepository;
import com.ecommerce.sb_ecommerce.repository.CartItemRepository;
import com.ecommerce.sb_ecommerce.repository.CartRepository;
import com.ecommerce.sb_ecommerce.repository.CategoryRepository;
import com.ecommerce.sb_ecommerce.repository.OrderRepository;
import com.ecommerce.sb_ecommerce.repository.PaymentRepository;
import com.ecommerce.sb_ecommerce.repository.ProductRepository;
import com.ecommerce.sb_ecommerce.repository.UserRepository;
import org.modelmapper.ModelMapper;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.util.List;
import java.util.ArrayList;
import java.time.LocalDate;

@Configuration
public class AppConfig {

    @Bean //use to put ModelMapper in the ApplicationContext
    public ModelMapper modelMapper() {
        return new ModelMapper();
    }

    @Bean
    @org.springframework.core.annotation.Order(2)
    public CommandLineRunner initData(CategoryRepository categoryRepository,
                                      ProductRepository productRepository,
                                      UserRepository userRepository,
                                      AddressRepository addressRepository,
                                      CartRepository cartRepository,
                                      CartItemRepository cartItemRepository,
                                      OrderRepository orderRepository,
                                      PaymentRepository paymentRepository) {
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
            }

            if (productRepository.count() == 0) {
                    Category electronics = categoryRepository.findByCategoryName("Electronics");
                    Category clothing = categoryRepository.findByCategoryName("Clothing");
                    Category homeAppliances = categoryRepository.findByCategoryName("Home Appliances");
                    Category books = categoryRepository.findByCategoryName("Books");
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

                seedRelations(userRepository, addressRepository, cartRepository, cartItemRepository,
                    orderRepository, paymentRepository, productRepository);
        };
    }

    private void seedRelations(UserRepository userRepository,
                               AddressRepository addressRepository,
                               CartRepository cartRepository,
                               CartItemRepository cartItemRepository,
                               OrderRepository orderRepository,
                               PaymentRepository paymentRepository,
                               ProductRepository productRepository) {
        User user = userRepository.findByUserName("user1").orElse(null);
        if (user == null) {
            return;
        }

        List<Address> addresses = addressRepository.findAddressByUser(user.getUserId());
        user.setAddresses(new ArrayList<>(addresses));

        Address address = addresses.stream().findFirst().orElseGet(() -> {
            Address newAddress = new Address("12 Nguyen Hue", "Ho Chi Minh", "700000", "Ho Chi Minh City", "Sunrise Apartment", "Vietnam");
            user.getAddresses().add(newAddress);
            return addressRepository.save(newAddress);
        });
        userRepository.save(user);

        Cart cart = cartRepository.findCartByUser_Email(user.getEmail());
        if (cart == null) {
            cart = new Cart();
            cart.setUser(user);
            cart.setTotalPrice(0.0);
            cartRepository.save(cart);
        }

        List<CartItem> cartItems = cartItemRepository.findCartItemByCart(cart);
        if (cartItems.isEmpty()) {
            List<Product> products = productRepository.findAll().stream().limit(2).toList();
            double total = 0.0;
            List<CartItem> newCartItems = new ArrayList<>();
            for (Product product : products) {
                CartItem item = new CartItem();
                item.setCart(cart);
                item.setProduct(product);
                item.setQuantity(1);
                item.setDiscount(product.getDiscount());
                item.setProductPrice(product.getSpecialPrice() != null ? product.getSpecialPrice() : product.getPrice());
                newCartItems.add(item);
                total += item.getProductPrice();
            }
            cartItemRepository.saveAll(newCartItems);
            cartItems = newCartItems;
            cart.setTotalPrice(total);
            cartRepository.save(cart);
        }

        long existingOrders = orderRepository.count();
        if (existingOrders < 30 && !cartItems.isEmpty()) {
            List<Product> products = productRepository.findAll();
            String[] statuses = {"Confirmed", "Processing", "Shipped", "Delivered", "Cancelled"};
            int ordersToCreate = (int) (30 - existingOrders);

            for (int orderIndex = 0; orderIndex < ordersToCreate; orderIndex++) {
                Order order = new Order();
                order.setEmail(user.getEmail());
                order.setOrderDate(LocalDate.now().minusDays(orderIndex));
                order.setOrderStatus(statuses[orderIndex % statuses.length]);
                order.setAddress(address);

                Payment payment = paymentRepository.save(new Payment(
                        "Cash on Delivery",
                        "MOCK-PAYMENT-" + (existingOrders + orderIndex + 1),
                        "SUCCESS",
                        "Mock payment",
                        "Mock Gateway"
                ));
                order.setPayment(payment);
                payment.setOrder(order);

                double total = 0.0;
                int itemCount = Math.min(3, products.size());
                for (int itemIndex = 0; itemIndex < itemCount; itemIndex++) {
                    Product product = products.get((orderIndex + itemIndex) % products.size());
                    int quantity = (orderIndex + itemIndex) % 3 + 1;
                    double productPrice = product.getSpecialPrice() != null
                            ? product.getSpecialPrice()
                            : product.getPrice();

                    OrderItem orderItem = new OrderItem();
                    orderItem.setOrder(order);
                    orderItem.setProduct(product);
                    orderItem.setAddress(address);
                    orderItem.setQuantity(quantity);
                    orderItem.setDiscount(product.getDiscount());
                    orderItem.setOrderedProductPrice(productPrice);
                    order.getOrderItems().add(orderItem);
                    total += productPrice * quantity;
                }

                order.setTotalAmount(total);
                orderRepository.save(order);
            }
        }
    }
}
