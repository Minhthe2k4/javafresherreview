package com.ecommerce.sb_ecommerce.service;

import com.ecommerce.sb_ecommerce.exceptions.APIException;
import com.ecommerce.sb_ecommerce.exceptions.ResourceNotFoundException;
import com.ecommerce.sb_ecommerce.model.*;
import com.ecommerce.sb_ecommerce.payload.OrderDTO;
import com.ecommerce.sb_ecommerce.payload.OrderItemDTO;
import com.ecommerce.sb_ecommerce.payload.OrderResponse;
import com.ecommerce.sb_ecommerce.repository.*;
import jakarta.transaction.Transactional;
import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
public class OrderServiceImpl implements OrderService{

    @Autowired
    private CartRepository cartRepository;

    @Autowired
    private OrderItemRepository orderItemRepository;

    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    private PaymentRepository paymentRepository;

    @Autowired
    private AddressRepository addressRepository;

    @Autowired
    private ProductRepository productRepository;

    @Autowired
    private CartService cartService;

    @Autowired
    private ModelMapper modelMapper;


    @Override
    @Transactional
    public OrderDTO placeOrder(String emailId, Long addressId, String paymentMethod, String pgName, String pgPaymentId, String pgStatus, String pgResponseMessage) {

        //Getting user cart
        Cart cart = cartRepository.findCartByEmail(emailId);

        if(cart == null) {
            throw new ResourceNotFoundException("Cart", "Email", emailId);
        }

        Address address = addressRepository.findById(addressId)
                .orElseThrow(() -> new ResourceNotFoundException("Address", "AddressId", addressId));

        //Create a new order with payment info

        Order order = new Order();
        order.setEmail(emailId);
        order.setOrderDate(LocalDate.now());
        order.setTotalAmount(cart.getTotalPrice());
        order.setOrderStatus("Order accepted");
        order.setAddress(address);

        //Set bidirectional relationship
        Payment payment = new Payment(paymentMethod, pgPaymentId, pgStatus, pgResponseMessage, pgName);
        payment.setOrder(order);
        Payment savedPayment = paymentRepository.save(payment);
        order.setPayment(savedPayment);


        Order savedOrder = orderRepository.save(order);
        //Get items from the cart to add into order items

        List<CartItem> cartItemList = cart.getCartItemList();

        if(cartItemList.isEmpty()) {
            throw new APIException("Cart is empty");
        }

        List<OrderItem> orderItems = cartItemList.stream()
                .map(cartItem -> {
                    OrderItem orderItem = new OrderItem();
                    orderItem.setOrder(savedOrder);
                    orderItem.setOrderedProductPrice(savedOrder.getTotalAmount());
                    orderItem.setDiscount(cartItem.getDiscount());
                    orderItem.setQuantity(cartItem.getQuantity());
                    orderItem.setProduct(cartItem.getProduct());
                    return orderItem;
                }).toList();

        orderItemRepository.saveAll(orderItems);

        //Update product stock
        cart.getCartItemList().forEach(item -> {
            int quantity = item.getQuantity();

            Product product = item.getProduct();
            product.setQuantity(product.getQuantity() - quantity);
            productRepository.save(product);

            //Clear the cart
            cartService.deleteProductFromCart(cart.getCartId(), item.getProduct().getId());
        });


        //Send back the order summary
        OrderDTO orderDTO = modelMapper.map(savedOrder, OrderDTO.class);

        List<OrderItemDTO> orderItemDTOs = orderItems.stream()
                .map(item -> modelMapper.map(item, OrderItemDTO.class))
                .toList();

        orderDTO.setOrderItemDTOS(orderItemDTOs);

        orderDTO.setAddressId(addressId);
        return orderDTO;
    }

    @Override
    public OrderResponse getAllOrders(Integer pageNumber, Integer pageSize, String sortBy, String sortOrder) {
        Sort sortByAndOrder = sortOrder.equalsIgnoreCase("asc")
                ? Sort.by(sortBy).ascending()
                : Sort.by(sortBy).descending();


        //Pageable is an interface representing the request for a specific page of data
        // from the database
        Pageable pageDetails = PageRequest.of(pageNumber, pageSize, sortByAndOrder);
        Page<Order> orderPage = orderRepository.findAll(pageDetails);

        List<Order> orderList = orderPage.getContent();

        List<OrderDTO> orderDTOList = orderList.stream()
                .map((order) -> {
                    return modelMapper.map(order, OrderDTO.class);
                }).toList();


        OrderResponse orderResponse = new OrderResponse();
        orderResponse.setContent(orderDTOList);
        orderResponse.setPageNumber(pageNumber);
        orderResponse.setTotalPages(orderPage.getTotalPages());
        orderResponse.setPageSize(orderPage.getSize());
        orderResponse.setTotalElement(orderPage.getTotalElements());
        orderResponse.setLastPage(orderPage.isLast());

        return orderResponse;

    }
}
