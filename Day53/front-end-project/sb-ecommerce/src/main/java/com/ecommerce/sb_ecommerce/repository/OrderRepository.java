package com.ecommerce.sb_ecommerce.repository;

import com.ecommerce.sb_ecommerce.model.Order;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

@Repository
public interface OrderRepository extends JpaRepository<Order, Long> {

    //Coalesce will help to show the value 0 if SUM(order.totalAmount) is NULL
    @Query("SELECT COALESCE(SUM(order.totalAmount), 0) FROM Order order")
    Double getTotalRevenue();
}
