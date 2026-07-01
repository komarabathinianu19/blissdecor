

// package com.blissdecor.backend.entity;

// import jakarta.persistence.Column;
// import jakarta.persistence.Entity;
// import jakarta.persistence.Id;
// import jakarta.persistence.Table;

// @Entity
// @Table(name = "products")
// public class Product {

//     @Id
//     private Long id;

//     private String name;

//     private String category;

//     private Double price;

//     @Column(name = "image_url")
//     private String imageUrl;

//     @Column(name = "delivery_time")
//     private String deliveryTime;

//     @Column(length = 2000)
//     private String description;

//     private Integer stock;

//     public Product() {
//     }

//     public Product(Long id, String name, String category, Double price, String imageUrl, String deliveryTime, String description, Integer stock) {
//         this.id = id;
//         this.name = name;
//         this.category = category;
//         this.price = price;
//         this.imageUrl = imageUrl;
//         this.deliveryTime = deliveryTime;
//         this.description = description;
//         this.stock = stock;
//     }

//     public Long getId() {
//         return id;
//     }

//     public void setId(Long id) {
//         this.id = id;
//     }

//     public String getName() {
//         return name;
//     }

//     public void setName(String name) {
//         this.name = name;
//     }

//     public String getCategory() {
//         return category;
//     }

//     public void setCategory(String category) {
//         this.category = category;
//     }

//     public Double getPrice() {
//         return price;
//     }

//     public void setPrice(Double price) {
//         this.price = price;
//     }

//     public String getImageUrl() {
//         return imageUrl;
//     }

//     public void setImageUrl(String imageUrl) {
//         this.imageUrl = imageUrl;
//     }

//     public String getDeliveryTime() {
//         return deliveryTime;
//     }

//     public void setDeliveryTime(String deliveryTime) {
//         this.deliveryTime = deliveryTime;
//     }

//     public String getDescription() {
//         return description;
//     }

//     public void setDescription(String description) {
//         this.description = description;
//     }

//     public Integer getStock() {
//         return stock;
//     }

//     public void setStock(Integer stock) {
//         this.stock = stock;
//     }
// }  



















// package com.blissdecor.backend.entity;

// import jakarta.persistence.*;

// @Entity
// @Table(name = "products")
// public class Product {

//     @Id
//     @GeneratedValue(strategy = GenerationType.IDENTITY)
//     private Long id;

//     private String name;

//     private String category;

//     private Double price;

//     @Column(name = "image_url", length = 2000)
//     private String imageUrl;

//     @Column(name = "delivery_time")
//     private String deliveryTime;

//     @Column(length = 2000)
//     private String description;

//     private Integer stock;

//     public Product() {
//     }

//     public Product(Long id, String name, String category, Double price, String imageUrl, String deliveryTime, String description, Integer stock) {
//         this.id = id;
//         this.name = name;
//         this.category = category;
//         this.price = price;
//         this.imageUrl = imageUrl;
//         this.deliveryTime = deliveryTime;
//         this.description = description;
//         this.stock = stock;
//     }

//     public Long getId() {
//         return id;
//     }

//     public String getName() {
//         return name;
//     }

//     public String getCategory() {
//         return category;
//     }

//     public Double getPrice() {
//         return price;
//     }

//     public String getImageUrl() {
//         return imageUrl;
//     }

//     public String getDeliveryTime() {
//         return deliveryTime;
//     }

//     public String getDescription() {
//         return description;
//     }

//     public Integer getStock() {
//         return stock;
//     }

//     public void setId(Long id) {
//         this.id = id;
//     }

//     public void setName(String name) {
//         this.name = name;
//     }

//     public void setCategory(String category) {
//         this.category = category;
//     }

//     public void setPrice(Double price) {
//         this.price = price;
//     }

//     public void setImageUrl(String imageUrl) {
//         this.imageUrl = imageUrl;
//     }

//     public void setDeliveryTime(String deliveryTime) {
//         this.deliveryTime = deliveryTime;
//     }

//     public void setDescription(String description) {
//         this.description = description;
//     }

//     public void setStock(Integer stock) {
//         this.stock = stock;
//     }
// }   















package com.blissdecor.backend.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "products")
public class Product {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;

    private String category;

    private Double price;

    @Column(name = "image_url", columnDefinition = "LONGTEXT")
    private String imageUrl;

    @Column(name = "delivery_time")
    private String deliveryTime;

    @Column(columnDefinition = "LONGTEXT")
    private String description;

    private Integer stock;

    public Product() {
    }

    public Product(Long id, String name, String category, Double price, String imageUrl, String deliveryTime, String description, Integer stock) {
        this.id = id;
        this.name = name;
        this.category = category;
        this.price = price;
        this.imageUrl = imageUrl;
        this.deliveryTime = deliveryTime;
        this.description = description;
        this.stock = stock;
    }

    public Long getId() {
        return id;
    }

    public String getName() {
        return name;
    }

    public String getCategory() {
        return category;
    }

    public Double getPrice() {
        return price;
    }

    public String getImageUrl() {
        return imageUrl;
    }

    public String getDeliveryTime() {
        return deliveryTime;
    }

    public String getDescription() {
        return description;
    }

    public Integer getStock() {
        return stock;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public void setName(String name) {
        this.name = name;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public void setPrice(Double price) {
        this.price = price;
    }

    public void setImageUrl(String imageUrl) {
        this.imageUrl = imageUrl;
    }

    public void setDeliveryTime(String deliveryTime) {
        this.deliveryTime = deliveryTime;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public void setStock(Integer stock) {
        this.stock = stock;
    }
}