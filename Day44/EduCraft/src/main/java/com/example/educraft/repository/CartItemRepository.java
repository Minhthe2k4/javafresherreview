package com.example.educraft.repository;

import com.example.educraft.model.Cart;
import com.example.educraft.model.CartItem;
import com.example.educraft.model.Course;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;


@Repository
public interface CartItemRepository extends JpaRepository<CartItem, Long> {

    @Query("SELECT cartItem FROM CartItem cartItem WHERE cartItem.course = ?1 AND cartItem.cart = ?2")
    CartItem findByCourseAndCart(Course course, Cart cart);
}
