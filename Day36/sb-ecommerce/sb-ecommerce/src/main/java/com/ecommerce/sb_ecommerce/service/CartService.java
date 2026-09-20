package com.ecommerce.sb_ecommerce.service;

import com.ecommerce.sb_ecommerce.payload.CartDTO;

public interface CartService {

    CartDTO addProductToCart(Long productId, Integer quantity);
}
