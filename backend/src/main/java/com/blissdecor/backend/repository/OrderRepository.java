// package com.blissdecor.backend.repository;

// import com.blissdecor.backend.entity.Order;
// import org.springframework.data.jpa.repository.JpaRepository;

// import java.util.List;

// public interface OrderRepository extends JpaRepository<Order, Long> {
//     List<Order> findByEmail(String email);
//     List<Order> findByOrderStatus(String orderStatus);
// }  





package com.blissdecor.backend.repository;

import com.blissdecor.backend.entity.Order;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDateTime;
import java.util.List;

public interface OrderRepository extends JpaRepository<Order, Long> {
    List<Order> findByEmail(String email);
    List<Order> findByOrderStatus(String orderStatus);
    List<Order> findByCreatedAtBetween(LocalDateTime start, LocalDateTime end);
}