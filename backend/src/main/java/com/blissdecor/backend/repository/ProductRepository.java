

// package com.blissdecor.backend.repository;

// import com.blissdecor.backend.entity.Product;
// import org.springframework.data.jpa.repository.JpaRepository;

// import java.util.List;

// public interface ProductRepository extends JpaRepository<Product, Long> {
//     List<Product> findByCategory(String category);
// }  






// package com.blissdecor.backend.repository;

// import com.blissdecor.backend.entity.Product;
// import org.springframework.data.jpa.repository.JpaRepository;

// import java.util.List;

// public interface ProductRepository extends JpaRepository<Product, Long> {
//     List<Product> findByCategoryIgnoreCase(String category);
// } 



package com.blissdecor.backend.repository;

import com.blissdecor.backend.entity.Product;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ProductRepository extends JpaRepository<Product, Long> {
}