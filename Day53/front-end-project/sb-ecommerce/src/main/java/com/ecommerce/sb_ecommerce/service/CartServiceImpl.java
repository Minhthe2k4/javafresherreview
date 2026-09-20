package com.ecommerce.sb_ecommerce.service;

import com.ecommerce.sb_ecommerce.exceptions.APIException;
import com.ecommerce.sb_ecommerce.exceptions.ResourceNotFoundException;
import com.ecommerce.sb_ecommerce.model.Cart;
import com.ecommerce.sb_ecommerce.model.CartItem;
import com.ecommerce.sb_ecommerce.model.Product;
import com.ecommerce.sb_ecommerce.payload.CartDTO;
import com.ecommerce.sb_ecommerce.payload.CartItemDTO;
import com.ecommerce.sb_ecommerce.payload.ProductDTO;
import com.ecommerce.sb_ecommerce.repository.CartItemRepository;
import com.ecommerce.sb_ecommerce.repository.CartRepository;
import com.ecommerce.sb_ecommerce.repository.ProductRepository;
import com.ecommerce.sb_ecommerce.utils.AuthUtils;
import jakarta.transaction.Transactional;
import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class CartServiceImpl implements CartService{

    @Autowired
    private CartRepository cartRepository;

    @Autowired
    private AuthUtils authUtils;

    @Autowired
    private ProductRepository productRepository;

    @Autowired
    private CartItemRepository cartItemRepository;

    @Autowired
    private ModelMapper modelMapper;


    @Override
    public CartDTO addProductToCart(Long productId, Integer quantity) {
        Cart cart = createCart();

        //Retrieve Product Details of the products that want to add
        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new ResourceNotFoundException("Product", "ProductId", productId));

        //Perform validations
        //Check if product added has existed in a user's cart
        CartItem cartItem = cartItemRepository.findCartItemByCartIdAndProductId(cart.getCartId(), productId);

        if (cartItem != null) {
            throw new APIException("Product " + product.getProductName() + " already existed in the cart");
        }

        //Check if stock for product exists or not
        if(product.getQuantity() == 0) {
            throw new APIException("Product " + product.getProductName() + " is not available now");
        }

        //Check if quantity for the product is enough or not
        if(quantity > product.getQuantity()) {
            throw new APIException("Please, make an order of the  " + product.getProductName() + " less than or equal to the quantity " + product.getQuantity());
        }

        //Create cart item
        CartItem newCartItem = new CartItem();
        newCartItem.setProduct(product);
        newCartItem.setCart(cart);
        newCartItem.setQuantity(quantity);
        newCartItem.setDiscount(product.getDiscount());
        newCartItem.setProductPrice(product.getSpecialPrice());

        //Save cart item
        cartItemRepository.save(newCartItem);

        product.setQuantity(product.getQuantity());

        cart.setTotalPrice(cart.getTotalPrice() + product.getSpecialPrice() * quantity);

        cartRepository.save(cart);

        //Return updated information
        CartDTO cartDTO = modelMapper.map(cart, CartDTO.class);

        List<CartItem> cartItems = cart.getCartItemList();

        //Move each product from cartItem to productDTO to show in the format of JSON
        List<ProductDTO> productDTOList = cartItems.stream()
                .map(item -> {
                    ProductDTO productDTO = modelMapper.map(item.getProduct(), ProductDTO.class);
                    //If we don't set this line -> it will take the total product instead of the number of
                    //products we add into cart
                    productDTO.setQuantity(item.getQuantity());
                    return productDTO;
                }).toList();

        cartDTO.setProducts(productDTOList);

        return cartDTO;
    }

    @Override
    public List<CartDTO> getAllCarts() {
        List<Cart> cartList = cartRepository.findAll();

        if(cartList.isEmpty()) {
            throw new APIException("No cart exist");
        }

        List<CartDTO> cartDTOList = cartList.stream()
                .map(cart -> {
                    CartDTO cartDTO = modelMapper.map(cart, CartDTO.class);
                    //Change list of products added to cart to list of productDTO
                    List<ProductDTO> productDTOList = cart.getCartItemList().stream()
                            .map(item -> {
                                ProductDTO productDTO = modelMapper.map(item.getProduct(), ProductDTO.class);
                                productDTO.setQuantity(item.getQuantity());
                                return productDTO;
                            }).toList();
                    cartDTO.setProducts(productDTOList);
                    return cartDTO;
                }).toList();

        return cartDTOList;

    }

    @Override
    public CartDTO getUserCart(Long cartId, Long userId) {
        cartRepository.findById(cartId)
                .orElseThrow(() -> new ResourceNotFoundException("Cart", "CartId", cartId));

        Cart userCart = cartRepository.findCartByCartIdAndUserId(cartId, userId);

        if(userCart == null) {
            throw new APIException("Cart not found with user id " + userId);
        }

        CartDTO cartDTO = modelMapper.map(userCart, CartDTO.class);

        List<ProductDTO> productDTOList = userCart.getCartItemList().stream()
                .map(item -> {
                    ProductDTO productDTO = modelMapper.map(item.getProduct(), ProductDTO.class);
                    productDTO.setQuantity(item.getQuantity());
                    return productDTO;
                }).toList();

        cartDTO.setProducts(productDTOList);

        return cartDTO;

    }

    @Override
    @Transactional //If there are any issues while implementing, it will roll back
    public CartDTO updateProductQuantity(Long productId, Integer quantity) {
        Cart userCart = cartRepository.findCartByUser_Email(authUtils.loggedInEmail());

        if(userCart == null) {
            throw new APIException("Cart not found");
        }

        CartItem cartItem = cartItemRepository.findCartItemByCartIdAndProductId(userCart.getCartId(), productId);

        if(cartItem == null) {
            throw new APIException("Cannot find the product " + productId + " in the cart");
        } 
        
        if(quantity < 0) {
            throw new APIException("The quantity is not valid");
        } else if (quantity == 0) {
            // If quantity is 0, we should remove the item from the cart
            userCart.setTotalPrice(userCart.getTotalPrice() - (cartItem.getProductPrice() * cartItem.getQuantity()));
            cartItemRepository.delete(cartItem);
            userCart.getCartItemList().remove(cartItem);
        } else {
            // Check against product stock
            if (quantity > cartItem.getProduct().getQuantity()) {
                throw new APIException("The quantity you adjust is larger than the number of products available");
            }
            
            // Calculate new total price
            double newTotalPrice = userCart.getTotalPrice() 
                    - (cartItem.getProductPrice() * cartItem.getQuantity()) 
                    + (cartItem.getProductPrice() * quantity);
            
            userCart.setTotalPrice(newTotalPrice);
            cartItem.setQuantity(quantity);
            cartItemRepository.save(cartItem);
        }

        cartRepository.save(userCart);

        CartDTO cartDTO = modelMapper.map(userCart, CartDTO.class);

        List<ProductDTO> productDTOList = userCart.getCartItemList().stream()
                .map(item -> {
                    ProductDTO productDTO = modelMapper.map(item.getProduct(), ProductDTO.class);
                    productDTO.setQuantity(item.getQuantity());
                    return productDTO;
                }).toList();

        cartDTO.setProducts(productDTOList);

        return cartDTO;

    }

    @Override
    @Transactional
    public CartDTO updateProductQuantityInCart(Long productId, Integer quantity) {
        Cart userCart = cartRepository.findCartByUser_Email(authUtils.loggedInEmail());
        Long cartId = userCart.getCartId();


        Cart cart = cartRepository.findById(cartId)
                .orElseThrow(() -> new ResourceNotFoundException("Cart", "CartId", cartId));

        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new ResourceNotFoundException("Product", "ProductId", productId));

        //Check if stock for product exists or not
        if(product.getQuantity() == 0) {
            throw new APIException("Product " + product.getProductName() + " is not available now");
        }

        //Check if quantity for the product is enough or not
        if(quantity > product.getQuantity()) {
            throw new APIException("Please, make an order of the  " + product.getProductName() + " less than or equal to the quantity " + product.getQuantity());
        }


        CartItem cartItem = cartItemRepository.findCartItemByCartIdAndProductId(userCart.getCartId(), productId);

        if(cartItem == null) {
            throw new APIException("Cannot find the product " + productId + " in the cart");
        }

        int newQuantity = cartItem.getQuantity() + quantity;

        if(newQuantity < 0) {
            throw new APIException("Quantity cannot lower than 0");
        }

        if(newQuantity == 0) {
            deleteProductFromCart(cartId, productId);
        } else {
            cartItem.setProductPrice(product.getSpecialPrice());
            cartItem.setQuantity(newQuantity);
            cartItem.setDiscount(product.getDiscount());
            cart.setTotalPrice(cart.getTotalPrice() + (cartItem.getProductPrice() * quantity));
            cartRepository.save(cart);
        }

        CartDTO cartDTO = modelMapper.map(userCart, CartDTO.class);

        List<ProductDTO> productDTOList = userCart.getCartItemList().stream()
                .map(item -> {
                    ProductDTO productDTO = modelMapper.map(item.getProduct(), ProductDTO.class);
                    productDTO.setQuantity(item.getQuantity());
                    return productDTO;
                }).toList();

        cartDTO.setProducts(productDTOList);

        return cartDTO;
    }

    @Override
    @Transactional
    public String deleteProductFromCart(Long cartId, Long productId) {
        Cart cart = cartRepository.findById(cartId)
                .orElseThrow(() -> new ResourceNotFoundException("Cart", "CartId", cartId));

        CartItem cartItem = cartItemRepository.findCartItemByCartIdAndProductId(cartId, productId);

        if(cartItem == null) {
            throw new APIException("Cannot find product with id " + productId + "in cart " + cartId);
        }

        cart.setTotalPrice(cart.getTotalPrice() - (cartItem.getProductPrice() * cartItem.getQuantity()));
        
        cartItemRepository.deleteProductByCartIdAndProductId(cartId, productId);
        cartRepository.save(cart);
        return "Remove product " + productId + " from cart successfully";
    }

    @Override
    public void updateProductInCarts(Long cartId, Long productId) {
        Cart cart = cartRepository.findById(cartId)
                .orElseThrow(() -> new ResourceNotFoundException("Cart", "CartId", cartId));

        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new ResourceNotFoundException("Product", "ProductId", productId));

        CartItem cartItem = cartItemRepository.findCartItemByCartIdAndProductId(cartId, productId);

        if(cartItem == null) {
            throw new APIException("Cannot find product with id " + productId + " in cart with id " + cartId);
        }

        //Delete old price in cart item
        double cartPrice = cart.getTotalPrice() - (cartItem.getProductPrice() * cartItem.getQuantity());

        //Update price in cart item
        cartItem.setProductPrice(product.getSpecialPrice());

        cartItemRepository.save(cartItem);

        cart.setTotalPrice(cartPrice + (cartItem.getProductPrice() * cartItem.getQuantity()));
        cartRepository.save(cart);
    }

    @Override
    @Transactional
    public String createOrUpdateCartWithItems(List<CartItemDTO> cartItemDTOS) {

        Cart userCart = createCart();

        double totalPrice = 0.00;

        cartItemRepository.deleteAllByCartId(userCart.getCartId());
        cartItemRepository.flush();
        userCart.getCartItemList().clear();

        for(CartItemDTO cartItem: cartItemDTOS) {
            Product p = productRepository.findById(cartItem.getProductId())
                    .orElseThrow(() -> new ResourceNotFoundException("Product", "ProductId", cartItem.getProductId()));

            if (cartItem.getQuantity() > p.getQuantity()) {
                throw new APIException("Not enough stock for product " + p.getProductName());
            }

            totalPrice += p.getSpecialPrice() * cartItem.getQuantity();


            CartItem ct = new CartItem();
            ct.setProduct(p);
            ct.setCart(userCart);
            ct.setQuantity(cartItem.getQuantity());
            ct.setProductPrice(p.getSpecialPrice());
            ct.setDiscount(p.getDiscount());

            userCart.getCartItemList().add(ct);

        }

        userCart.setTotalPrice(totalPrice);
        cartRepository.save(userCart);

        return "Cart created/updated with the new items successfully";
    }


    private Cart createCart() {
        Cart userCart = cartRepository.findCartByUser_Email(authUtils.loggedInEmail());

        if(userCart != null) {
            return userCart;
        }

        Cart cart = new Cart();
        cart.setTotalPrice(0.00);
        cart.setUser(authUtils.loggedByUser());

        return cartRepository.save(cart);
    }

}
