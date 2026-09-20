package com.example.educraft.repository;

import com.example.educraft.model.Order;
import com.example.educraft.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface OrderRepository extends JpaRepository<Order, Long> {
    Order findByUser(User user);
}
