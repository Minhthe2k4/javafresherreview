package com.ecommerce.sb_ecommerce.repository;

import com.ecommerce.sb_ecommerce.model.Cart;
import com.ecommerce.sb_ecommerce.model.CartItem;
import com.ecommerce.sb_ecommerce.model.Product;
import jakarta.transaction.Transactional;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface CartItemRepository extends JpaRepository<CartItem, Long> {

    @Query("SELECT cartItem FROM CartItem cartItem WHERE cartItem.cart.cartId = ?1 AND cartItem.product.id = ?2")
    CartItem findCartItemByCartIdAndProductId(Long cartId, Long productId);

    @Modifying //This is used to tell JPA that you are intending to modify the database
    @Transactional
    @Query("DELETE FROM CartItem c WHERE c.cart.cartId = ?1 AND c.product.id = ?2")
    void deleteProductByCartIdAndProductId(Long cartId, Long productId);

    @Modifying
    @Query("DELETE FROM CartItem c WHERE c.cart.cartId = ?1")
    int deleteAllByCartId(Long cartId);

    List<CartItem> findCartItemByCart(Cart cart);
}
