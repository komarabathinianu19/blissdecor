package com.blissdecor.backend.repository;

import com.blissdecor.backend.entity.CartItem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

public interface CartItemRepository extends JpaRepository<CartItem, Long> {

    List<CartItem> findByUserEmail(String userEmail);

    Optional<CartItem> findByUserEmailAndProductId(String userEmail, Long productId);

    @Modifying
    @Transactional
    @Query("DELETE FROM CartItem c WHERE c.userEmail = :userEmail")
    void deleteCartItemsByUserEmail(@Param("userEmail") String userEmail);
}