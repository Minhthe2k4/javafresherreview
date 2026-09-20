package com.example.educraft.service;

import com.example.educraft.exception.APIException;
import com.example.educraft.exception.ResourceNotFoundException;
import com.example.educraft.model.Cart;
import com.example.educraft.model.CartItem;
import com.example.educraft.model.Course;
import com.example.educraft.payload.CartDTO;
import com.example.educraft.payload.CartItemDTO;
import com.example.educraft.payload.CourseDTO;
import com.example.educraft.repository.CartItemRepository;
import com.example.educraft.repository.CartRepository;
import com.example.educraft.repository.CourseRepository;
import com.example.educraft.utils.AuthUtils;
import jakarta.transaction.Transactional;
import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;


@Service
public class CartServiceImpl implements CartService {

    @Autowired
    private AuthUtils authUtils;

    @Autowired
    private CartRepository cartRepository;

    @Autowired
    private CourseRepository courseRepository;

    @Autowired
    private CartItemRepository cartItemRepository;

    @Autowired
    private ModelMapper modelMapper;


    @Override
    @Transactional
    public CartDTO addCourseToCart(Long courseId, Integer quantity) throws APIException {

        Cart cart = createCart();

        Course course = courseRepository.findById(courseId)
                .orElseThrow(() -> new ResourceNotFoundException("Course", "CouseId", courseId));

        if(quantity > course.getQuantity()) {
            throw new APIException("The quantity you chose cannot be provided");
        }

        if(quantity <= 0) {
            throw new APIException("The quantity must be greater than 0");
        }

        if(course.getQuantity() == 0) {
            throw new APIException("The product has sold out");
        }

        CartItem cartItem = cartItemRepository.findByCourseAndCart(course, cart);

        if(cartItem != null) {
            int newQuantity = cartItem.getQuantity() + quantity;

            if (newQuantity > course.getQuantity()) {
                throw new APIException("The total quantity chosen exceeds available stock");
            }

            cartItem.setQuantity(cartItem.getQuantity() + quantity);
            cartItemRepository.save(cartItem);
        } else {

            CartItem cartIt = new CartItem();
            cartIt.setCart(cart);
            cartIt.setCourse(course);
            cartIt.setProductPrice(course.getPrice());
            cartIt.setQuantity(quantity);
            cartItemRepository.save(cartIt);
            cart.getCartItems().add(cartIt);
        }

        cart.setUser(authUtils.loginByUser());

        double calculatedTotalPrice = cart.getCartItems().stream()
                .mapToDouble(item -> item.getProductPrice() * item.getQuantity())
                .sum();
        cart.setTotalPrice(calculatedTotalPrice);
        cartRepository.save(cart);

        CartDTO cartDTO = modelMapper.map(cart, CartDTO.class);

        List<CourseDTO> courseDTOList = cart.getCartItems().stream()
                .map(cartI -> {
                    CourseDTO courseDTO = modelMapper.map(cartI.getCourse(), CourseDTO.class);
                    courseDTO.setQuantity(cartI.getQuantity());
                    return courseDTO;
                }).toList();
        cartDTO.setCourses(courseDTOList);

        return cartDTO;

    }

    @Override
    public CartDTO getCartUser() {
        Cart cart = cartRepository.findByUser(authUtils.loginByUser());

        if (cart == null) {
            throw new ResourceNotFoundException("Cart", "User", authUtils.loginByUser().getUserName());
        }

        List<CourseDTO> courseDTOList = cart.getCartItems().stream()
                .map(cartI -> {
                    CourseDTO courseDTO = modelMapper.map(cartI.getCourse(), CourseDTO.class);
                    courseDTO.setQuantity(cartI.getQuantity());
                    return courseDTO;
                }).toList();

        CartDTO cartDTO = modelMapper.map(cart, CartDTO.class);
        cartDTO.setCourses(courseDTOList);

        return cartDTO;
    }


    public Cart createCart() {
        Cart cart = cartRepository.findByUser(authUtils.loginByUser());

        if(cart == null) {
            Cart ct = new Cart();
            ct.setUser(authUtils.loginByUser());
            ct.setTotalPrice(0.0);
            return cartRepository.save(ct);
        }

        return cart;
    }
}
