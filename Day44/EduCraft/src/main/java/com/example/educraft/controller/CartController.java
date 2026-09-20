package com.example.educraft.controller;


import com.example.educraft.exception.APIException;
import com.example.educraft.payload.CartDTO;
import com.example.educraft.service.CartService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
public class CartController {

    @Autowired
    private CartService cartService;

    @PostMapping("/carts/courses/{courseId}/quantity/{quantity}")
    public ResponseEntity<?> addCourseToCart(@PathVariable Long courseId, @PathVariable Integer quantity) throws APIException {
        CartDTO cartDTO = cartService.addCourseToCart(courseId, quantity);
        return new ResponseEntity<>(cartDTO, HttpStatus.CREATED);
    }


    @GetMapping("/carts")
    public ResponseEntity<?> getCartUser() {
        CartDTO cartDTO = cartService.getCartUser();
        return new ResponseEntity<>(cartDTO, HttpStatus.OK);
    }
}
