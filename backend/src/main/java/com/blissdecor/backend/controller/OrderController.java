

// package com.blissdecor.backend.controller;

// import com.blissdecor.backend.entity.Order;
// import com.blissdecor.backend.entity.OrderItem;
// import com.blissdecor.backend.repository.OrderRepository;
// import org.springframework.beans.factory.annotation.Autowired;
// import org.springframework.http.ResponseEntity;
// import org.springframework.transaction.annotation.Transactional;
// import org.springframework.web.bind.annotation.*;

// import java.math.BigDecimal;
// import java.util.ArrayList;
// import java.util.List;
// import java.util.Optional;

// @RestController
// @RequestMapping("/api/orders")
// @CrossOrigin(origins = {"http://localhost:3000", "http://localhost:3001"})
// public class OrderController {

//     @Autowired
//     private OrderRepository orderRepository;

//     @GetMapping("/test")
//     public String testApi() {
//         return "Order API is working";
//     }

//     @Transactional
//     @PostMapping("/save")
//     public ResponseEntity<?> saveOrder(@RequestBody Order order) {
//         try {
//             if (order.getCustomerName() == null || order.getCustomerName().trim().isEmpty()) {
//                 return ResponseEntity.badRequest().body("Customer name is required");
//             }

//             if (order.getEmail() == null || order.getEmail().trim().isEmpty()) {
//                 return ResponseEntity.badRequest().body("Email is required");
//             }

//             if (order.getPhone() == null || order.getPhone().trim().isEmpty()) {
//                 return ResponseEntity.badRequest().body("Phone number is required");
//             }

//             if (order.getAddress() == null || order.getAddress().trim().isEmpty()) {
//                 return ResponseEntity.badRequest().body("Address is required");
//             }

//             if (order.getItems() == null || order.getItems().isEmpty()) {
//                 return ResponseEntity.badRequest().body("Order must contain at least one item");
//             }

//             BigDecimal subtotal = BigDecimal.ZERO;
//             List<OrderItem> preparedItems = new ArrayList<>();

//             for (OrderItem item : order.getItems()) {
//                 if (item.getProductName() == null || item.getProductName().trim().isEmpty()) {
//                     return ResponseEntity.badRequest().body("Each item must have product name");
//                 }

//                 if (item.getPrice() == null || item.getQuantity() == null) {
//                     return ResponseEntity.badRequest().body("Each item must have price and quantity");
//                 }

//                 if (item.getQuantity() <= 0) {
//                     return ResponseEntity.badRequest().body("Item quantity must be greater than 0");
//                 }

//                 BigDecimal itemTotal = item.getPrice().multiply(BigDecimal.valueOf(item.getQuantity()));
//                 item.setItemTotal(itemTotal);
//                 item.setOrder(order);

//                 subtotal = subtotal.add(itemTotal);
//                 preparedItems.add(item);
//             }

//             order.setItems(preparedItems);
//             order.setSubtotal(subtotal);

//             if (order.getDeliveryCharge() == null) {
//                 order.setDeliveryCharge(BigDecimal.ZERO);
//             }

//             order.setTotalAmount(subtotal.add(order.getDeliveryCharge()));

//             if (order.getOrderStatus() == null || order.getOrderStatus().trim().isEmpty()) {
//                 order.setOrderStatus("ORDERED");
//             }

//             if (order.getPaymentStatus() == null || order.getPaymentStatus().trim().isEmpty()) {
//                 order.setPaymentStatus("PENDING");
//             }

//             if (order.getPaymentMethod() == null || order.getPaymentMethod().trim().isEmpty()) {
//                 order.setPaymentMethod("COD");
//             }

//             Order savedOrder = orderRepository.save(order);
//             return ResponseEntity.ok(savedOrder);

//         } catch (Exception e) {
//             return ResponseEntity.badRequest().body("Error saving order: " + e.getMessage());
//         }
//     }

//     @GetMapping
//     public List<Order> getAllOrders() {
//         return orderRepository.findAll();
//     }

//     @GetMapping("/{id}")
//     public ResponseEntity<?> getOrderById(@PathVariable Long id) {
//         Optional<Order> order = orderRepository.findById(id);

//         if (order.isPresent()) {
//             return ResponseEntity.ok(order.get());
//         }

//         return ResponseEntity.badRequest().body("Order not found");
//     }

//     @GetMapping("/email/{email}")
//     public List<Order> getOrdersByEmail(@PathVariable String email) {
//         return orderRepository.findByEmail(email);
//     }

//     @PutMapping("/{id}/status")
//     public ResponseEntity<?> updateOrderStatus(@PathVariable Long id, @RequestParam String status) {
//         Optional<Order> optionalOrder = orderRepository.findById(id);

//         if (optionalOrder.isPresent()) {
//             Order existingOrder = optionalOrder.get();
//             existingOrder.setOrderStatus(status);
//             Order updatedOrder = orderRepository.save(existingOrder);
//             return ResponseEntity.ok(updatedOrder);
//         }

//         return ResponseEntity.badRequest().body("Order not found");
//     }
// }  

























// package com.blissdecor.backend.controller;

// import com.blissdecor.backend.entity.Order;
// import com.blissdecor.backend.entity.OrderItem;
// import com.blissdecor.backend.repository.OrderRepository;
// import com.blissdecor.backend.service.EmailService;
// import org.springframework.beans.factory.annotation.Autowired;
// import org.springframework.http.ResponseEntity;
// import org.springframework.transaction.annotation.Transactional;
// import org.springframework.web.bind.annotation.*;

// import java.math.BigDecimal;
// import java.util.ArrayList;
// import java.util.List;
// import java.util.Optional;

// @RestController
// @RequestMapping("/api/orders")
// @CrossOrigin(origins = {"http://localhost:3000", "http://localhost:3001", "http://localhost:3002"})
// public class OrderController {

//     @Autowired
//     private OrderRepository orderRepository;

//     @Autowired
//     private EmailService emailService;

//     @GetMapping("/test")
//     public String testApi() {
//         return "Order API is working";
//     }

//     @Transactional
//     @PostMapping("/save")
//     public ResponseEntity<?> saveOrder(@RequestBody Order order) {
//         try {
//             if (order.getCustomerName() == null || order.getCustomerName().trim().isEmpty()) {
//                 return ResponseEntity.badRequest().body("Customer name is required");
//             }

//             if (order.getEmail() == null || order.getEmail().trim().isEmpty()) {
//                 return ResponseEntity.badRequest().body("Email is required");
//             }

//             if (order.getPhone() == null || order.getPhone().trim().isEmpty()) {
//                 return ResponseEntity.badRequest().body("Phone number is required");
//             }

//             if (order.getAddress() == null || order.getAddress().trim().isEmpty()) {
//                 return ResponseEntity.badRequest().body("Address is required");
//             }

//             if (order.getItems() == null || order.getItems().isEmpty()) {
//                 return ResponseEntity.badRequest().body("Order must contain at least one item");
//             }

//             BigDecimal subtotal = BigDecimal.ZERO;
//             List<OrderItem> preparedItems = new ArrayList<>();

//             for (OrderItem item : order.getItems()) {
//                 if (item.getProductName() == null || item.getProductName().trim().isEmpty()) {
//                     return ResponseEntity.badRequest().body("Each item must have product name");
//                 }

//                 if (item.getPrice() == null || item.getQuantity() == null) {
//                     return ResponseEntity.badRequest().body("Each item must have price and quantity");
//                 }

//                 if (item.getQuantity() <= 0) {
//                     return ResponseEntity.badRequest().body("Item quantity must be greater than 0");
//                 }

//                 BigDecimal itemTotal = item.getPrice().multiply(BigDecimal.valueOf(item.getQuantity()));
//                 item.setItemTotal(itemTotal);
//                 item.setOrder(order);

//                 subtotal = subtotal.add(itemTotal);
//                 preparedItems.add(item);
//             }

//             order.setItems(preparedItems);
//             order.setSubtotal(subtotal);

//             if (order.getDeliveryCharge() == null) {
//                 order.setDeliveryCharge(BigDecimal.ZERO);
//             }

//             order.setTotalAmount(subtotal.add(order.getDeliveryCharge()));

//             if (order.getOrderStatus() == null || order.getOrderStatus().trim().isEmpty()) {
//                 order.setOrderStatus("ORDERED");
//             }

//             if (order.getPaymentStatus() == null || order.getPaymentStatus().trim().isEmpty()) {
//                 order.setPaymentStatus("PENDING");
//             }

//             if (order.getPaymentMethod() == null || order.getPaymentMethod().trim().isEmpty()) {
//                 order.setPaymentMethod("COD");
//             }

//             Order savedOrder = orderRepository.save(order);

// try {
//     emailService.sendOrderConfirmationEmail(savedOrder);
//     System.out.println("Order confirmation mail sent to: " + savedOrder.getEmail());
// } catch (Exception mailError) {
//     mailError.printStackTrace();
//     System.out.println("Mail sending failed: " + mailError.getMessage());
// }

//             return ResponseEntity.ok(savedOrder);

//         } catch (Exception e) {
//             return ResponseEntity.badRequest().body("Error saving order: " + e.getMessage());
//         }
//     }

//     @GetMapping
//     public List<Order> getAllOrders() {
//         return orderRepository.findAll();
//     }

//     @GetMapping("/{id}")
//     public ResponseEntity<?> getOrderById(@PathVariable Long id) {
//         Optional<Order> order = orderRepository.findById(id);

//         if (order.isPresent()) {
//             return ResponseEntity.ok(order.get());
//         }

//         return ResponseEntity.badRequest().body("Order not found");
//     }

//     @GetMapping("/email/{email}")
//     public List<Order> getOrdersByEmail(@PathVariable String email) {
//         return orderRepository.findByEmail(email);
//     }

//     @PutMapping("/{id}/status")
//     public ResponseEntity<?> updateOrderStatus(@PathVariable Long id, @RequestParam String status) {
//         Optional<Order> optionalOrder = orderRepository.findById(id);

//         if (optionalOrder.isPresent()) {
//             Order existingOrder = optionalOrder.get();
//             existingOrder.setOrderStatus(status);
//             Order updatedOrder = orderRepository.save(existingOrder);
//             return ResponseEntity.ok(updatedOrder);
//         }

//         return ResponseEntity.badRequest().body("Order not found");
//     }
// }  































package com.blissdecor.backend.controller;

import com.blissdecor.backend.entity.Order;
import com.blissdecor.backend.entity.OrderItem;
import com.blissdecor.backend.repository.OrderRepository;
import com.blissdecor.backend.repository.ProductRepository;
import com.blissdecor.backend.service.EmailService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/orders")
@CrossOrigin(origins = {"http://localhost:3000", "http://localhost:3001", "http://localhost:3002"})
public class OrderController {

    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    private ProductRepository productRepository;

    @Autowired
    private EmailService emailService;

    @GetMapping("/test")
    public String testApi() {
        return "Order API is working";
    }

    @Transactional
    @PostMapping("/save")
    public ResponseEntity<?> saveOrder(@RequestBody Order order) {
        try {
            if (order.getCustomerName() == null || order.getCustomerName().trim().isEmpty()) {
                return ResponseEntity.badRequest().body("Customer name is required");
            }

            if (order.getEmail() == null || order.getEmail().trim().isEmpty()) {
                return ResponseEntity.badRequest().body("Email is required");
            }

            if (order.getPhone() == null || order.getPhone().trim().isEmpty()) {
                return ResponseEntity.badRequest().body("Phone number is required");
            }

            if (order.getAddress() == null || order.getAddress().trim().isEmpty()) {
                return ResponseEntity.badRequest().body("Address is required");
            }

            if (order.getItems() == null || order.getItems().isEmpty()) {
                return ResponseEntity.badRequest().body("Order must contain at least one item");
            }

            BigDecimal subtotal = BigDecimal.ZERO;
            List<OrderItem> preparedItems = new ArrayList<>();

            for (OrderItem item : order.getItems()) {
                if (item.getProductName() == null || item.getProductName().trim().isEmpty()) {
                    return ResponseEntity.badRequest().body("Each item must have product name");
                }

                if (item.getPrice() == null || item.getQuantity() == null) {
                    return ResponseEntity.badRequest().body("Each item must have price and quantity");
                }

                if (item.getQuantity() <= 0) {
                    return ResponseEntity.badRequest().body("Item quantity must be greater than 0");
                }

                BigDecimal itemTotal = item.getPrice().multiply(BigDecimal.valueOf(item.getQuantity()));
                item.setItemTotal(itemTotal);
                item.setOrder(order);

                subtotal = subtotal.add(itemTotal);
                preparedItems.add(item);
            }

            order.setItems(preparedItems);
            order.setSubtotal(subtotal);

            if (order.getDeliveryCharge() == null) {
                order.setDeliveryCharge(BigDecimal.ZERO);
            }

            order.setTotalAmount(subtotal.add(order.getDeliveryCharge()));

            if (order.getOrderStatus() == null || order.getOrderStatus().trim().isEmpty()) {
                order.setOrderStatus("ORDERED");
            }

            if (order.getPaymentStatus() == null || order.getPaymentStatus().trim().isEmpty()) {
                order.setPaymentStatus("PENDING");
            }

            if (order.getPaymentMethod() == null || order.getPaymentMethod().trim().isEmpty()) {
                order.setPaymentMethod("COD");
            }

            Order savedOrder = orderRepository.save(order);

            try {
                emailService.sendOrderConfirmationEmail(savedOrder);
                System.out.println("Order confirmation mail sent to: " + savedOrder.getEmail());
            } catch (Exception mailError) {
                mailError.printStackTrace();
                System.out.println("Mail sending failed: " + mailError.getMessage());
            }

            return ResponseEntity.ok(savedOrder);

        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error saving order: " + e.getMessage());
        }
    }

    @GetMapping
    public List<Order> getAllOrders() {
        return orderRepository.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getOrderById(@PathVariable Long id) {
        Optional<Order> order = orderRepository.findById(id);

        if (order.isPresent()) {
            return ResponseEntity.ok(order.get());
        }

        return ResponseEntity.badRequest().body("Order not found");
    }

    @GetMapping("/email/{email}")
    public List<Order> getOrdersByEmail(@PathVariable String email) {
        return orderRepository.findByEmail(email);
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<?> updateOrderStatus(@PathVariable Long id, @RequestParam String status) {
        Optional<Order> optionalOrder = orderRepository.findById(id);

        if (optionalOrder.isPresent()) {
            Order existingOrder = optionalOrder.get();
            existingOrder.setOrderStatus(status);
            Order updatedOrder = orderRepository.save(existingOrder);
            return ResponseEntity.ok(updatedOrder);
        }

        return ResponseEntity.badRequest().body("Order not found");
    }

    @GetMapping("/stats/admin")
    public ResponseEntity<?> getAdminStats() {
        try {
            long totalOrders = orderRepository.count();
            long totalProducts = productRepository.count();

            List<Order> pendingOrdersList = orderRepository.findAll()
                    .stream()
                    .filter(order -> order.getOrderStatus() != null
                            && !order.getOrderStatus().equalsIgnoreCase("DELIVERED"))
                    .toList();

            long pendingOrders = pendingOrdersList.size();

            LocalDate today = LocalDate.now();
            LocalDateTime startOfDay = today.atStartOfDay();
            LocalDateTime endOfDay = today.plusDays(1).atStartOfDay();

            long todaysOrders = orderRepository.findByCreatedAtBetween(startOfDay, endOfDay).size();

            Map<String, Object> stats = new HashMap<>();
            stats.put("todaysOrders", todaysOrders);
            stats.put("totalOrders", totalOrders);
            stats.put("totalProducts", totalProducts);
            stats.put("pendingOrders", pendingOrders);

            return ResponseEntity.ok(stats);

        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error fetching admin stats: " + e.getMessage());
        }
    }
}