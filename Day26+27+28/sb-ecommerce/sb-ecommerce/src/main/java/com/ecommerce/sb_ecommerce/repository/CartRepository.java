package com.ecommerce.sb_ecommerce.repository;

import com.ecommerce.sb_ecommerce.model.Cart;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface CartRepository extends JpaRepository<Cart, Long> {

    //?1 indicates that the first parameter being passed should be placed over there
    //?2 the second param, ...
    @Query("SELECT c FROM Cart c WHERE c.user.email = ?1")
    Cart findCartByEmail(String email);

    @Query("SELECT cart FROM Cart cart WHERE cart.cartId = ?1 AND cart.user.userId = ?2")
    Cart findCartByCartIdAndUserId(Long cartId, Long userId);

    Cart findCartByUser_Email(String s);

    @Query("SELECT cart FROM Cart cart JOIN FETCH cart.cartItemList ci JOIN FETCH ci.product p WHERE p.id = ?1")
    List<Cart> findCartsByProductId(Long productId);
}
