// package com.blissdecor.backend.config;

// import com.blissdecor.backend.entity.Product;
// import com.blissdecor.backend.service.ProductService;
// import org.springframework.boot.CommandLineRunner;
// import org.springframework.stereotype.Component;

// import java.util.List;

// @Component
// public class ProductDataLoader implements CommandLineRunner {

//     private final ProductService productService;

//     public ProductDataLoader(ProductService productService) {
//         this.productService = productService;
//     }

//     @Override
//     public void run(String... args) {
//         if (productService.getProductsCount() > 0) {
//             System.out.println("Products already exist. Skipping data load.");
//             return;
//         }

//         List<Product> products = List.of(
//             new Product(1L, "LED Peacock wall hanging Art", "wall-decor", 2599.0, "/assets/wd1.jpg", "5–7 days", "Premium handcrafted peacock wall decor to elevate your living space.", 10),
//             new Product(2L, "Moon Shelf light", "wall-decor", 1899.0, "/assets/wd7.jpg", "4–6 days", "Half moon shelf with lights.", 10),
//             new Product(3L, "Flower Vase Decor", "wall-decor", 2499.0, "/assets/wd3.jpg", "5–7 days", "Modern Flowers with vase.", 10),
//             new Product(4L, "Glass Vase Shelf", "wall-decor", 2299.0, "/assets/wd4.jpg", "5–7 days", "Wall shelf with galss vase.", 10),
//             new Product(5L, "Leaf Wall Lamp", "wall-decor", 999.0, "/assets/wd5.jpg", "5–7 days", "Golden leaf wall lamp decor.", 10),
//             new Product(6L, "Elephant LED Art", "wall-decor", 2599.0, "/assets/wd6.jpg", "5–7 days", "Elephant wall art with LED.", 10),
//             new Product(7L, "Abstract Peacock Frame", "wall-decor", 1899.0, "/assets/wd2.jpg", "5–7 days", "Artistic peacock metal wall frame.", 10),
//             new Product(8L, "Round Decor Shelf", "wall-decor", 2199.0, "/assets/wd8.jpg", "5–7 days", "Round shelf with ceramic vase.", 10),

//             new Product(9L, "Scented Candle", "scented-candles", 399.0, "/assets/c4.jpg", "3–5 days", "Soothing scented candle for a calming home atmosphere.", 10),
//             new Product(10L, "Scented Candle", "scented-candles", 299.0, "/assets/c3.jpg", "3–5 days", "Soothing scented candle for a calming home atmosphere.", 10),
//             new Product(11L, "Scented Candle", "scented-candles", 499.0, "/assets/c9.jpg", "3–5 days", "Soothing scented candle for a calming home atmosphere.", 10),
//             new Product(12L, "Scented Candle", "scented-candles", 499.0, "/assets/c1.jpg", "3–5 days", "Soothing scented candle for a calming home atmosphere.", 10),
//             new Product(13L, "Scented Candle", "scented-candles", 399.0, "/assets/c6.jpg", "3–5 days", "Soothing scented candle for a calming home atmosphere.", 10),
//             new Product(14L, "Scented Candle", "scented-candles", 299.0, "/assets/c7.jpg", "3–5 days", "Soothing scented candle for a calming home atmosphere.", 10),
//             new Product(15L, "Scented Candle", "scented-candles", 299.0, "/assets/c8.jpg", "3–5 days", "Soothing scented candle for a calming home atmosphere.", 10),
//             new Product(16L, "Scented Candle", "scented-candles", 199.0, "/assets/c2.jpg", "3–5 days", "Soothing scented candle for a calming home atmosphere.", 10),
//             new Product(17L, "Scented Candle", "scented-candles", 299.0, "/assets/c10.jpg", "3–5 days", "Soothing scented candle for a calming home atmosphere.", 10),
//             new Product(18L, "Scented Candle", "scented-candles", 339.0, "/assets/c11.jpg", "3–5 days", "Soothing scented candle for a calming home atmosphere.", 10),
//             new Product(19L, "Scented Candle", "scented-candles", 249.0, "/assets/c12.jpg", "3–5 days", "Soothing scented candle for a calming home atmosphere.", 10),
//             new Product(20L, "Scented Candle", "scented-candles", 149.0, "/assets/c13.jpg", "3–5 days", "Soothing scented candle for a calming home atmosphere.", 10),
//             new Product(21L, "Scented Candle", "scented-candles", 299.0, "/assets/c14.jpg", "3–5 days", "Soothing scented candle for a calming home atmosphere.", 10),
//             new Product(22L, "Scented Candle", "scented-candles", 199.0, "/assets/c15.jpg", "3–5 days", "Soothing scented candle for a calming home atmosphere.", 10),
//             new Product(46L, "Scented Candle", "scented-candles", 199.0, "/assets/i4.jpg", "3–5 days", "Soothing scented candle for a calming home atmosphere.", 10),

//             new Product(23L, "Ceramic Vase", "vases", 1299.0, "/assets/v1.png", "5–8 days", "Minimal ceramic vase perfect for modern interiors.", 10),
//             new Product(24L, "Art Face Floral Vase", "vases", 1399.0, "/assets/v2.jpg", "5–8 days", "Minimal ceramic vase perfect for modern interiors.", 10),
//             new Product(25L, "Twisted White Vase", "vases", 999.0, "/assets/v3.jpg", "5–8 days", "Minimal ceramic vase perfect for modern interiors.", 10),
//             new Product(26L, "Modern Curve Ceramic Vase", "vases", 899.0, "/assets/v4.jpg", "5–8 days", "Minimal ceramic vase perfect for modern interiors.", 10),
//             new Product(27L, "Black and White Bow Vase", "vases", 1099.0, "/assets/v5.jpg", "5–8 days", "Minimal ceramic vase perfect for modern interiors.", 10),
//             new Product(28L, "Flower Vase", "vases", 799.0, "/assets/v6.jpg", "5–8 days", "Minimal ceramic vase perfect for modern interiors.", 10),
//             new Product(29L, "Stylish Black Vase", "vases", 899.0, "/assets/v7.jpg", "5–8 days", "Minimal ceramic vase perfect for modern interiors.", 10),
//             new Product(30L, "Ceramic Green Vase", "vases", 999.0, "/assets/v8.jpg", "5–8 days", "Minimal ceramic vase perfect for modern interiors.", 10),

//             new Product(31L, "Wooden frame Mirror", "mirrors", 999.0, "/assets/m8.jpg", "5–8 days", "Minimal ceramic vase perfect for modern interiors.", 10),
//             new Product(32L, "Black circle Mirror", "mirrors", 599.0, "/assets/m7.jpg", "5–8 days", "Minimal ceramic vase perfect for modern interiors.", 10),
//             new Product(33L, "Butterfly design Mirror", "mirrors", 499.0, "/assets/m3.jpg", "5–8 days", "Minimal ceramic vase perfect for modern interiors.", 10),
//             new Product(34L, "Mirror", "mirrors", 459.0, "/assets/m4.jpg", "5–8 days", "Minimal ceramic vase perfect for modern interiors.", 10),
//             new Product(35L, "Mirror", "mirrors", 299.0, "/assets/m5.jpg", "5–8 days", "Minimal ceramic vase perfect for modern interiors.", 10),
//             new Product(36L, "Mirror", "mirrors", 599.0, "/assets/m6.jpg", "5–8 days", "Minimal ceramic vase perfect for modern interiors.", 10),
//             new Product(37L, "Mirror", "mirrors", 499.0, "/assets/m9.jpg", "5–8 days", "Minimal ceramic vase perfect for modern interiors.", 10),
//             new Product(38L, "Mirror", "mirrors", 449.0, "/assets/m10.jpg", "5–8 days", "Minimal ceramic vase perfect for modern interiors.", 10),
//             new Product(39L, "Mirror", "mirrors", 259.0, "/assets/m11.jpg", "5–8 days", "Minimal ceramic vase perfect for modern interiors.", 10),
//             new Product(45L, "Mirror", "mirrors", 259.0, "/assets/m1.jpg", "5–8 days", "Minimal ceramic vase perfect for modern interiors.", 10),

//             new Product(40L, "wall clock", "clocks", 759.0, "/assets/w1.jpg", "5–8 days", "Minimal ceramic vase perfect for modern interiors.", 10),
//             new Product(41L, "wall clock", "clocks", 999.0, "/assets/w3.jpg", "5–8 days", "Minimal ceramic vase perfect for modern interiors.", 10),
//             new Product(42L, "wall clock", "clocks", 1599.0, "/assets/w4.jpg", "5–8 days", "Minimal ceramic vase perfect for modern interiors.", 10),
//             new Product(43L, "wall clock", "clocks", 1499.0, "/assets/w5.jpg", "5–8 days", "Minimal ceramic vase perfect for modern interiors.", 10),
//             new Product(44L, "wall clock", "clocks", 2559.0, "/assets/w6.jpg", "5–8 days", "Minimal ceramic vase perfect for modern interiors.", 10),
//             new Product(47L, "wall clock", "clocks", 699.0, "/assets/w2.jpg", "5–8 days", "Minimal ceramic vase perfect for modern interiors.", 10),
//             new Product(48L, "wall clock", "clocks", 1449.0, "/assets/w9.jpg", "5–8 days", "Minimal ceramic vase perfect for modern interiors.", 10),
//             new Product(49L, "wall clock", "clocks", 1799.0, "/assets/w10.jpg", "5–8 days", "Minimal ceramic vase perfect for modern interiors.", 10),
//             new Product(50L, "wall clock", "clocks", 1799.0, "/assets/w10.jpg", "5–8 days", "Minimal ceramic vase perfect for modern interiors.", 10)
//         );

//         productService.saveAllProducts(products);
//         System.out.println("Products inserted successfully into MySQL.");
//     }
// }  























package com.blissdecor.backend.config;

import com.blissdecor.backend.entity.Product;
import com.blissdecor.backend.service.ProductService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.ArrayList;
import java.util.List;

@Component
public class ProductDataLoader implements CommandLineRunner {

    @Autowired
    private ProductService productService;

    @Override
    public void run(String... args) throws Exception {
        if (productService.getProductsCount() > 0) {
            System.out.println("Products already exist, skipping data load.");
            return;
        }

        List<Product> products = new ArrayList<>();

        Product p1 = new Product();
        p1.setName("LED Peacock wall hanging Art");
        p1.setCategory("wall-decor");
        p1.setDescription("Premium handcrafted peacock wall decor.");
        p1.setImageUrl("/assets/wd1.jpg");
        p1.setPrice(2599.0);
        p1.setStock(10);
        p1.setDeliveryTime("5-7 days");
        products.add(p1);

        Product p2 = new Product();
        p2.setName("Moon Shelf light");
        p2.setCategory("wall-decor");
        p2.setDescription("Half moon shelf with lights.");
        p2.setImageUrl("/assets/wd7.jpg");
        p2.setPrice(1899.0);
        p2.setStock(10);
        p2.setDeliveryTime("4-6 days");
        products.add(p2);

        productService.saveAllProducts(products);

        System.out.println("Sample products loaded successfully.");
    }
}