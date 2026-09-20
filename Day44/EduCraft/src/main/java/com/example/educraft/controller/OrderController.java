package com.example.educraft.controller;

import com.example.educraft.payload.OrderDTO;
import com.example.educraft.service.OrderService;
import com.example.educraft.utils.AuthUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api")
public class OrderController {

    @Autowired
    private AuthUtils authUtils;

    @Autowired
    private OrderService orderService;

    @PostMapping("/orders/checkout")
    public ResponseEntity<?> createOrder() {
        OrderDTO orderDTO = orderService.createOrder(authUtils.loginByUser());
        return new ResponseEntity<>(orderDTO, HttpStatus.CREATED);
    }
}
