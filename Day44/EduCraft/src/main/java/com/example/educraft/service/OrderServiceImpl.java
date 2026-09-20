package com.example.educraft.service;

import com.example.educraft.exception.ResourceNotFoundException;
import com.example.educraft.model.*;
import com.example.educraft.payload.OrderDTO;
import com.example.educraft.payload.OrderItemDTO;
import com.example.educraft.repository.*;
import jakarta.transaction.Transactional;
import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.Date;
import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;


@Service
public class OrderServiceImpl implements OrderService{

    @Autowired
    private CartRepository cartRepository;

    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    private OrderItemRepository orderItemRepository;

    @Autowired
    private ModelMapper modelMapper;

    @Autowired
    private CourseRepository courseRepository;


    @Autowired
    private CartItemRepository cartItemRepository;


    @Override
    @Transactional
    public OrderDTO createOrder(User user) {
        Cart cart = cartRepository.findByUser(user);

        if(cart == null) {
            throw new ResourceNotFoundException("Cart for you is not available now");
        }

        if (cart.getCartItems() == null || cart.getCartItems().isEmpty()) {
            throw new ResourceNotFoundException("Cart is empty");
        }

        Order order = new Order();
        order.setUser(user);
        order.setStatus(OrderStatus.ORDERED);
        order.setTotalAmount(cart.getTotalPrice());
        order.setOrderDate(new Date());
        order = orderRepository.save(order);

        Order finalOrder = order;

        List<OrderItem> orderItems = cart.getCartItems().stream()
                .map(cartItem -> {
                    OrderItem ot = new OrderItem();
                    ot.setOrderedProductPrice(cartItem.getProductPrice());
                    ot.setQuantity(cartItem.getQuantity());
                    ot.setCourse(cartItem.getCourse());
                    ot.setOrder(finalOrder);
                    return orderItemRepository.save(ot);
                }).collect(Collectors.toList());

        order.setOrderItems(orderItems);
        orderRepository.save(order);

        cart.getCartItems().forEach(cartItem -> {
            cartItem.getCourse().setQuantity(cartItem.getCourse().getQuantity() - cartItem.getQuantity());
            courseRepository.save(cartItem.getCourse());
        });

        cart.removeCartItem(cart.getCartItems());
        cart.setTotalPrice(0.0);
        cartRepository.save(cart);

        OrderDTO orderDTO = modelMapper.map(order, OrderDTO.class);

        Set<OrderItemDTO> orderItemDTOSet  = orderItems.stream()
                .map(orderItem -> {
                    return modelMapper.map(orderItem, OrderItemDTO.class);
                }).collect(Collectors.toSet());

        orderDTO.setOrderItems(orderItemDTOSet);

        return orderDTO;


    }
}
