package com.example.educraft.service;

import com.example.educraft.exception.APIException;
import com.example.educraft.payload.CartDTO;

public interface CartService {
    CartDTO addCourseToCart(Long courseId, Integer quantity) throws APIException;

    CartDTO getCartUser();
}
