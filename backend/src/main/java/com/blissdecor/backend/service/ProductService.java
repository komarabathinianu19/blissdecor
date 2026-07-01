
// package com.blissdecor.backend.service;

// import com.blissdecor.backend.entity.Product;
// import com.blissdecor.backend.repository.ProductRepository;
// import org.springframework.stereotype.Service;

// import java.util.List;
// import java.util.Optional;

// @Service
// public class ProductService {

//     private final ProductRepository productRepository;

//     public ProductService(ProductRepository productRepository) {
//         this.productRepository = productRepository;
//     }

//     public Product saveProduct(Product product) {
//         return productRepository.save(product);
//     }

//     public List<Product> saveAllProducts(List<Product> products) {
//         return productRepository.saveAll(products);
//     }

//     public List<Product> getAllProducts() {
//         return productRepository.findAll();
//     }

//     public Optional<Product> getProductById(Long id) {
//         return productRepository.findById(id);
//     }

//     public List<Product> getProductsByCategory(String category) {
//         return productRepository.findByCategory(category);
//     }

//     public long getProductsCount() {
//         return productRepository.count();
//     }
// }  













// package com.blissdecor.backend.service;

// import com.blissdecor.backend.entity.Product;
// import com.blissdecor.backend.repository.ProductRepository;
// import org.springframework.stereotype.Service;

// import java.util.List;
// import java.util.Optional;

// @Service
// public class ProductService {

//     private final ProductRepository productRepository;

//     public ProductService(ProductRepository productRepository) {
//         this.productRepository = productRepository;
//     }

//     public Product saveProduct(Product product) {
//         return productRepository.save(product);
//     }

//     public List<Product> getAllProducts() {
//         return productRepository.findAll();
//     }

//     public Optional<Product> getProductById(Long id) {
//         return productRepository.findById(id);
//     }

//     public List<Product> getProductsByCategory(String category) {
//         return productRepository.findByCategoryIgnoreCase(category);
//     }

//     public Product updateProduct(Long id, Product updatedProduct) {
//         return productRepository.findById(id).map(product -> {
//             product.setName(updatedProduct.getName());
//             product.setCategory(updatedProduct.getCategory());
//             product.setPrice(updatedProduct.getPrice());
//             product.setImageUrl(updatedProduct.getImageUrl());
//             product.setDeliveryTime(updatedProduct.getDeliveryTime());
//             product.setDescription(updatedProduct.getDescription());
//             product.setStock(updatedProduct.getStock());
//             return productRepository.save(product);
//         }).orElseThrow(() -> new RuntimeException("Product not found with id: " + id));
//     }

//     public void deleteProduct(Long id) {
//         productRepository.deleteById(id);
//     }
// }  



















package com.blissdecor.backend.service;

import com.blissdecor.backend.entity.Product;
import com.blissdecor.backend.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class ProductService {

    @Autowired
    private ProductRepository productRepository;

    public List<Product> getAllProducts() {
        return productRepository.findAll();
    }

    public Optional<Product> getProductById(Long id) {
        return productRepository.findById(id);
    }

    public Product saveProduct(Product product) {
        return productRepository.save(product);
    }

    public List<Product> saveAllProducts(List<Product> products) {
        return productRepository.saveAll(products);
    }

    public long getProductsCount() {
        return productRepository.count();
    }

    public void deleteProduct(Long id) {
        productRepository.deleteById(id);
    }
}