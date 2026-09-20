package com.ecommerce.sb_ecommerce.service;

import com.ecommerce.sb_ecommerce.exceptions.APIException;
import com.ecommerce.sb_ecommerce.exceptions.ResourceNotFoundException;
import com.ecommerce.sb_ecommerce.model.Cart;
import com.ecommerce.sb_ecommerce.model.Category;
import com.ecommerce.sb_ecommerce.model.Product;
import com.ecommerce.sb_ecommerce.payload.CartDTO;
import com.ecommerce.sb_ecommerce.payload.ProductDTO;
import com.ecommerce.sb_ecommerce.payload.ProductResponse;
import com.ecommerce.sb_ecommerce.repository.CartRepository;
import com.ecommerce.sb_ecommerce.repository.CategoryRepository;
import com.ecommerce.sb_ecommerce.repository.ProductRepository;
import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;

@Service
public class ProductServiceImpl implements ProductService{

    @Autowired
    private ProductRepository productRepository;

    @Autowired
    private CategoryRepository categoryRepository;

    @Autowired
    private CartService cartService;

    @Autowired
    private CartRepository cartRepository;

    @Autowired
    private ModelMapper modelMapper;

    @Autowired
    private FileService fileService;

    @Value("${project.image}") //Help to get value from application.properties
    private String path;

    @Value("${image.base.url}")
    private String imageBaseUrls;

    @Override
    public ProductResponse getAllProducts(Integer pageNumber, Integer pageSize, String sortBy, String sortOrder, String keyword, String category) {

        //Set up sortByAndOrder
        Sort sortByAndOrder = sortOrder.equalsIgnoreCase("asc")
                ? Sort.by(sortBy).ascending()
                : Sort.by(sortBy).descending();

        //Encapsulate the pagination requirement
        Pageable pageDetails  = PageRequest.of(pageNumber, pageSize, sortByAndOrder);

        //It helps to create a dynamic WHERE query
        //Root: represent the entity
        //Query: represent the overall SQL
        //criteriaBuilder: create a comparable function like, equal, greater than...
        Specification<Product> spec = Specification.where((root, query, criteriaBuilder) -> criteriaBuilder.conjunction());
        if (keyword != null && !keyword.isEmpty()) {
            spec = spec.and((root, query, criteriaBuilder) ->
                    criteriaBuilder.like(criteriaBuilder.lower(root.get("productName")), "%" + keyword.toLowerCase() + "%"));
        }

        if (category != null && !category.isEmpty()) {
            spec = spec.and((root, query, criteriaBuilder) ->
                    criteriaBuilder.like(criteriaBuilder.lower(root.get("category").get("categoryName")), "%" + category.toLowerCase() + "%"));
        }
        
        //Access the database to get exactly that data
        Page<Product> productPage = productRepository.findAll(spec, pageDetails);

        List<Product> products = productPage.getContent();

        if(products.isEmpty()) {
            throw new APIException("No available");
        }

        List<ProductDTO> productDTOList = products.stream()
                .map(this::mapToProductDTO)
                .toList();

        ProductResponse productResponse = new ProductResponse();
        productResponse.setContent(productDTOList);
        productResponse.setPageNumber(productPage.getNumber());
        productResponse.setPageSize(productPage.getSize());
        productResponse.setTotalElements(productPage.getTotalElements());
        productResponse.setTotalPages(productPage.getTotalPages());
        productResponse.setLastPage(productPage.isLast());
        productResponse.setSortBy(sortBy);
        productResponse.setSortOrder(sortOrder);

        return productResponse;

    }

    private String constructImageUrl(String imageName) {
        if (imageName == null) return null;
        if (imageName.startsWith("http://") || imageName.startsWith("https://")) {
            return imageName;
        }
        return imageBaseUrls.endsWith("/") ? imageBaseUrls + imageName : imageBaseUrls + "/" + imageName;
    }

    private ProductDTO mapToProductDTO(Product product) {
        ProductDTO dto = modelMapper.map(product, ProductDTO.class);
        dto.setImage(constructImageUrl(product.getImage()));
        dto.setCategoryName(product.getCategory().getCategoryName());
        return dto;
    }

    @Override
    public ProductDTO addProduct(ProductDTO productDTO, Long categoryId) {

        Product product = modelMapper.map(productDTO, Product.class);

        //Check if product already present or not
        Product repeatedProduct = productRepository.findByProductName(product.getProductName());

        if(repeatedProduct != null) {
            throw new APIException("Product existed");
        }

        Category chosenCategory = categoryRepository.findById(categoryId)
                .orElseThrow(() -> new ResourceNotFoundException("Category", "CategoryId", categoryId));
        product.setCategory(chosenCategory);

        Double specialPrice = product.getPrice() -  (product.getPrice() * (product.getDiscount() /100));
        product.setSpecialPrice(specialPrice);

        Product savedProduct = productRepository.save(product);

        return mapToProductDTO(savedProduct);
    }

    @Override
    public ProductResponse getProductsByCategory(Long categoryId, Integer pageNumber, Integer pageSize, String sortBy, String sortOrder) {
        Category chosenCategory = categoryRepository.findById(categoryId)
                .orElseThrow(() -> new ResourceNotFoundException("Category", "CategoryId", categoryId));

        Sort sortByAndOrder = sortOrder.equalsIgnoreCase("asc")
                ? Sort.by(sortBy).ascending()
                : Sort.by(sortBy).descending();

        Pageable pageDetails = PageRequest.of(pageNumber, pageSize, sortByAndOrder);

        Page<Product> productPage = productRepository.findByCategoryOrderByPriceAsc(chosenCategory, pageDetails);

        List<Product> productList = productPage.getContent();

        if(productList.isEmpty()) {
            throw new ResourceNotFoundException("Product", "CategoryId", categoryId);
        }

        List<ProductDTO> productDTOList = productList.stream()
                .map(this::mapToProductDTO)
                .toList();

        ProductResponse productResponse = new ProductResponse();
        productResponse.setContent(productDTOList);
        productResponse.setPageNumber(productPage.getNumber());
        productResponse.setPageSize(productPage.getSize());
        productResponse.setTotalElements(productPage.getTotalElements());
        productResponse.setTotalPages(productPage.getTotalPages());
        productResponse.setLastPage(productPage.isLast());
        productResponse.setSortBy(sortBy);
        productResponse.setSortOrder(sortOrder);

        return productResponse;
    }

    @Override
    public ProductResponse getProductByKeyword(String keyword, Integer pageNumber, Integer pageSize, String sortBy, String sortOrder) {

        Sort sortByAndOrder = sortOrder.equalsIgnoreCase("asc")
                ? Sort.by(sortBy).ascending()
                : Sort.by(sortBy).descending();

        Pageable pageDetails = PageRequest.of(pageNumber, pageSize, sortByAndOrder);

        Page<Product> productPage = productRepository.findByProductNameLikeIgnoreCase('%' + keyword + '%', pageDetails); //% helps to find relatively without a need to find fully

        List<Product> productList = productPage.getContent();

        if(productList.isEmpty()) {
            throw new ResourceNotFoundException("Product", "ProductName", keyword);
        }

        List<ProductDTO> productDTOS = productList.stream()
                .map(this::mapToProductDTO)
                .toList();

        ProductResponse productResponse = new ProductResponse();
        productResponse.setContent(productDTOS);
        productResponse.setPageNumber(productPage.getNumber());
        productResponse.setPageSize(productPage.getSize());
        productResponse.setTotalElements(productPage.getTotalElements());
        productResponse.setTotalPages(productPage.getTotalPages());
        productResponse.setLastPage(productPage.isLast());
        productResponse.setSortBy(sortBy);
        productResponse.setSortOrder(sortOrder);

        return productResponse;
    }

    @Override
    public ProductDTO updateProduct(Long productId, ProductDTO productDTO) {
        Product product = modelMapper.map(productDTO, Product.class);

        productRepository.findById(productId)
                .orElseThrow(() -> new ResourceNotFoundException("Product", "ProductId", productId));

        product.setId(productId);
        Product savedProduct = productRepository.save(product);

        //Find carts containing product needed to update
        List<Cart> carts = cartRepository.findCartsByProductId(productId);

        //Transform List<Product> to List<ProductDTO> and set it to cartDTO
        List<CartDTO> cartDTOS = carts.stream().map(cart -> {
            CartDTO cartDTO = modelMapper.map(cart, CartDTO.class);

            List<ProductDTO> productDTOList = cart.getCartItemList().stream()
                    .map(p -> mapToProductDTO(p.getProduct()))
                    .toList();
            cartDTO.setProducts(productDTOList);
            return cartDTO;
        }).toList();

        cartDTOS.forEach(cart -> cartService.updateProductInCarts(cart.getCartId(), productId));

        //Another way of doing
        //After finding the value to edit, call set all the function we want to edit
        return mapToProductDTO(savedProduct);

    }

    @Override
    public String deleteProduct(Long productId) {
        Product deletedProduct = productRepository.findById(productId)
                .orElseThrow(() -> new ResourceNotFoundException("Product", "ProductId", productId));

        List<Cart> cartList = cartRepository.findCartsByProductId(productId);

        cartList.forEach(cart -> {
            cartService.deleteProductFromCart(cart.getCartId(), productId);
        });

        productRepository.delete(deletedProduct);

        return "Deleted successfully";
    }

    @Override
    public ProductDTO updateProductImage(Long productId, MultipartFile image) throws IOException {
        //Procedure:
        //Get the product from database
        Product productFromDatabase = productRepository.findById(productId)
                .orElseThrow(() -> new ResourceNotFoundException("Product", "ProductId", productId));

        //Upload image to server
        //Get the file name of uploading image
        String fileName = fileService.uploadImage(path, image);


        //Updating the new file name to the product
        productFromDatabase.setImage(fileName);

        //Save updated product
        Product updatedProduct = productRepository.save(productFromDatabase);

        //Return DTO after mapping product to DTO
        return mapToProductDTO(updatedProduct);
    }



}
