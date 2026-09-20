package com.ecommerce.sb_ecommerce.controller;

import com.ecommerce.sb_ecommerce.model.Cart;
import com.ecommerce.sb_ecommerce.model.User;
import com.ecommerce.sb_ecommerce.payload.CartDTO;
import com.ecommerce.sb_ecommerce.payload.CartItemDTO;
import com.ecommerce.sb_ecommerce.repository.CartRepository;
import com.ecommerce.sb_ecommerce.service.CartService;
import com.ecommerce.sb_ecommerce.utils.AuthUtils;
import org.apache.coyote.Response;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import jakarta.validation.Valid;

import java.util.List;

@RestController
@RequestMapping("/api")
public class CartController {

    @Autowired
    private CartRepository cartRepository;

    @Autowired
    private AuthUtils authUtils;

    @Autowired
    private CartService cartService;

    @PostMapping("/carts/products/{productId}/quantity/{quantity}")
    public ResponseEntity<CartDTO> addProductToCart(@PathVariable  Long productId,
                                                    @PathVariable Integer quantity) {
        CartDTO cartDTO = cartService.addProductToCart(productId, quantity);
        return new ResponseEntity<>(cartDTO, HttpStatus.CREATED);
    }

    @PostMapping("/carts/create")
    public ResponseEntity<String> createOrUpdateCart(@RequestBody List<@Valid CartItemDTO> cartItemDTOS) {
        String response = cartService.createOrUpdateCartWithItems(cartItemDTOS);
        return new ResponseEntity<>(response, HttpStatus.CREATED);
    }

    @GetMapping("/carts")
    public ResponseEntity<?> getAllCarts() {
        List<CartDTO> cartDTOList = cartService.getAllCarts();
        return new ResponseEntity<>(cartDTOList, HttpStatus.OK);
    }

    @GetMapping("/carts/users/cart")
    public ResponseEntity<?> getUserCart() {
        Cart cart = cartRepository.findCartByUser_Email(authUtils.loggedInEmail());

        CartDTO cartDTO = cartService.getUserCart(cart.getCartId(), authUtils.loggedByUser().getUserId());
        return new ResponseEntity<>(cartDTO, HttpStatus.OK);
    }

//    @PutMapping("/cart/products/{productId}/quantity/{quantity}")
//    public ResponseEntity<?> updateProductQuantity(@PathVariable Long productId, @PathVariable Integer quantity) {
//        CartDTO cartDTO = cartService.updateProductQuantity(productId, quantity);
//        return new ResponseEntity<>(cartDTO, HttpStatus.OK);
//    }


    @PutMapping("/cart/products/{productId}/quantity/{operation}")
    public ResponseEntity<?> updateQuantityOfProduct(@PathVariable Long productId, @PathVariable String operation) {
        CartDTO cartDTO = cartService.updateProductQuantityInCart(productId, operation.equalsIgnoreCase("delete") ? -1 : 1);
        return new ResponseEntity<>(cartDTO, HttpStatus.OK);
    }

    @DeleteMapping("/carts/{cartId}/product/{productId}")
    public ResponseEntity<?> deleteProductFromCart(@PathVariable  Long cartId, @PathVariable Long productId) {
        String status = cartService.deleteProductFromCart(cartId, productId);
        return new ResponseEntity<>(status, HttpStatus.OK);
    }
}
