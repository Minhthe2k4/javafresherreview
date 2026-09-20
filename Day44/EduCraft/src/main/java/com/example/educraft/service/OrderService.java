package com.example.educraft.service;

import com.example.educraft.model.User;
import com.example.educraft.payload.OrderDTO;

public interface OrderService {
    OrderDTO createOrder(User user);
}
