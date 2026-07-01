

// package com.blissdecor.backend.controller;

// import com.blissdecor.backend.entity.CartItem;
// import com.blissdecor.backend.entity.UserProfile;
// import com.blissdecor.backend.repository.CartItemRepository;
// import com.blissdecor.backend.repository.UserProfileRepository;
// import org.springframework.beans.factory.annotation.Autowired;
// import org.springframework.http.ResponseEntity;
// import org.springframework.transaction.annotation.Transactional;
// import org.springframework.web.bind.annotation.*;

// import java.util.List;
// import java.util.Optional;

// @RestController
// @RequestMapping("/api/cart")
// @CrossOrigin(origins = {"http://localhost:3000", "http://localhost:3001"})
// public class CartController {

//     @Autowired
//     private CartItemRepository cartItemRepository;

//     @Autowired
//     private UserProfileRepository userProfileRepository;

//     @GetMapping("/test")
//     public String testApi() {
//         return "Cart API is working";
//     }

//     @GetMapping("/{email}")
//     public ResponseEntity<?> getCartByUser(@PathVariable String email) {
//         try {
//             List<CartItem> items = cartItemRepository.findByUserEmail(email);
//             return ResponseEntity.ok(items);
//         } catch (Exception e) {
//             return ResponseEntity.badRequest().body("Error fetching cart: " + e.getMessage());
//         }
//     }

//     @PostMapping("/add")
//     public ResponseEntity<?> addToCart(@RequestBody CartItem cartItem) {
//         try {
//             if (cartItem.getUserEmail() == null || cartItem.getUserEmail().trim().isEmpty()) {
//                 return ResponseEntity.badRequest().body("User email is required");
//             }

//             Optional<UserProfile> profileOptional = userProfileRepository.findByEmail(cartItem.getUserEmail());

//             if (profileOptional.isEmpty()) {
//                 return ResponseEntity.badRequest().body("Please complete profile before adding to cart");
//             }

//             UserProfile profile = profileOptional.get();

//             if (profile.getFullName() == null || profile.getFullName().trim().isEmpty()
//                     || profile.getEmail() == null || profile.getEmail().trim().isEmpty()
//                     || profile.getPhone() == null || profile.getPhone().trim().isEmpty()
//                     || profile.getAddress() == null || profile.getAddress().trim().isEmpty()) {
//                 return ResponseEntity.badRequest().body("Profile is incomplete. Please complete profile before adding to cart");
//             }

//             if (cartItem.getProductId() == null) {
//                 return ResponseEntity.badRequest().body("Product id is required");
//             }

//             if (cartItem.getProductName() == null || cartItem.getProductName().trim().isEmpty()) {
//                 return ResponseEntity.badRequest().body("Product name is required");
//             }

//             if (cartItem.getPrice() == null) {
//                 return ResponseEntity.badRequest().body("Product price is required");
//             }

//             if (cartItem.getQuantity() == null || cartItem.getQuantity() <= 0) {
//                 cartItem.setQuantity(1);
//             }

//             Optional<CartItem> existing =
//                     cartItemRepository.findByUserEmailAndProductId(
//                             cartItem.getUserEmail(),
//                             cartItem.getProductId()
//                     );

//             if (existing.isPresent()) {
//                 CartItem existingItem = existing.get();
//                 existingItem.setQuantity(existingItem.getQuantity() + cartItem.getQuantity());
//                 CartItem updated = cartItemRepository.save(existingItem);
//                 return ResponseEntity.ok(updated);
//             }

//             CartItem saved = cartItemRepository.save(cartItem);
//             return ResponseEntity.ok(saved);

//         } catch (Exception e) {
//             return ResponseEntity.badRequest().body("Error adding to cart: " + e.getMessage());
//         }
//     }

//     @PutMapping("/update/{id}")
//     public ResponseEntity<?> updateCartItemQuantity(@PathVariable Long id, @RequestParam Integer quantity) {
//         try {
//             Optional<CartItem> optionalCartItem = cartItemRepository.findById(id);

//             if (optionalCartItem.isEmpty()) {
//                 return ResponseEntity.badRequest().body("Cart item not found");
//             }

//             CartItem cartItem = optionalCartItem.get();

//             if (quantity == null || quantity <= 0) {
//                 cartItemRepository.deleteById(id);
//                 return ResponseEntity.ok("Cart item removed");
//             }

//             cartItem.setQuantity(quantity);
//             CartItem updated = cartItemRepository.save(cartItem);
//             return ResponseEntity.ok(updated);

//         } catch (Exception e) {
//             return ResponseEntity.badRequest().body("Error updating cart item: " + e.getMessage());
//         }
//     }

//     @DeleteMapping("/remove/{id}")
//     public ResponseEntity<?> removeCartItem(@PathVariable Long id) {
//         try {
//             if (!cartItemRepository.existsById(id)) {
//                 return ResponseEntity.badRequest().body("Cart item not found");
//             }

//             cartItemRepository.deleteById(id);
//             return ResponseEntity.ok("Cart item removed successfully");

//         } catch (Exception e) {
//             return ResponseEntity.badRequest().body("Error removing cart item: " + e.getMessage());
//         }
//     }

//     @Transactional
//     @DeleteMapping("/clear/{email}")
//     public ResponseEntity<?> clearCart(@PathVariable String email) {
//         try {
//             cartItemRepository.deleteCartItemsByUserEmail(email);
//             return ResponseEntity.ok("Cart cleared successfully");
//         } catch (Exception e) {
//             return ResponseEntity.badRequest().body("Error clearing cart: " + e.getMessage());
//         }
//     }
// }  























package com.blissdecor.backend.controller;

import com.blissdecor.backend.entity.CartItem;
import com.blissdecor.backend.entity.UserProfile;
import com.blissdecor.backend.repository.CartItemRepository;
import com.blissdecor.backend.repository.UserProfileRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/cart")
@CrossOrigin(origins = {
        "http://localhost:3000",
        "http://localhost:3001",
        "http://localhost:3002"
})
public class CartController {

    @Autowired
    private CartItemRepository cartItemRepository;

    @Autowired
    private UserProfileRepository userProfileRepository;

    @GetMapping("/test")
    public String testApi() {
        return "Cart API is working";
    }

    @GetMapping("/{email}")
    public ResponseEntity<?> getCartByUser(@PathVariable String email) {
        try {
            List<CartItem> items = cartItemRepository.findByUserEmail(email);
            return ResponseEntity.ok(items);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error fetching cart: " + e.getMessage());
        }
    }

    @PostMapping("/add")
    public ResponseEntity<?> addToCart(@RequestBody CartItem cartItem) {
        try {
            if (cartItem.getUserEmail() == null || cartItem.getUserEmail().trim().isEmpty()) {
                return ResponseEntity.badRequest().body("User email is required");
            }

            Optional<UserProfile> profileOptional = userProfileRepository.findByEmail(cartItem.getUserEmail());

            if (profileOptional.isEmpty()) {
                return ResponseEntity.badRequest().body("Please complete profile before adding to cart");
            }

            UserProfile profile = profileOptional.get();

            if (profile.getFullName() == null || profile.getFullName().trim().isEmpty()
                    || profile.getEmail() == null || profile.getEmail().trim().isEmpty()
                    || profile.getPhone() == null || profile.getPhone().trim().isEmpty()
                    || profile.getAddress() == null || profile.getAddress().trim().isEmpty()) {
                return ResponseEntity.badRequest().body("Profile is incomplete. Please complete profile before adding to cart");
            }

            if (cartItem.getProductId() == null) {
                return ResponseEntity.badRequest().body("Product id is required");
            }

            if (cartItem.getProductName() == null || cartItem.getProductName().trim().isEmpty()) {
                return ResponseEntity.badRequest().body("Product name is required");
            }

            if (cartItem.getPrice() == null) {
                return ResponseEntity.badRequest().body("Product price is required");
            }

            if (cartItem.getQuantity() == null || cartItem.getQuantity() <= 0) {
                cartItem.setQuantity(1);
            }

            Optional<CartItem> existing =
                    cartItemRepository.findByUserEmailAndProductId(
                            cartItem.getUserEmail(),
                            cartItem.getProductId()
                    );

            if (existing.isPresent()) {
                CartItem existingItem = existing.get();
                existingItem.setQuantity(existingItem.getQuantity() + cartItem.getQuantity());
                CartItem updated = cartItemRepository.save(existingItem);
                return ResponseEntity.ok(updated);
            }

            CartItem saved = cartItemRepository.save(cartItem);
            return ResponseEntity.ok(saved);

        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error adding to cart: " + e.getMessage());
        }
    }

    @PutMapping("/update/{id}")
    public ResponseEntity<?> updateCartItemQuantity(@PathVariable Long id, @RequestParam Integer quantity) {
        try {
            Optional<CartItem> optionalCartItem = cartItemRepository.findById(id);

            if (optionalCartItem.isEmpty()) {
                return ResponseEntity.badRequest().body("Cart item not found");
            }

            CartItem cartItem = optionalCartItem.get();

            if (quantity == null || quantity <= 0) {
                cartItemRepository.deleteById(id);
                return ResponseEntity.ok("Cart item removed");
            }

            cartItem.setQuantity(quantity);
            CartItem updated = cartItemRepository.save(cartItem);
            return ResponseEntity.ok(updated);

        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error updating cart item: " + e.getMessage());
        }
    }

    @DeleteMapping("/remove/{id}")
    public ResponseEntity<?> removeCartItem(@PathVariable Long id) {
        try {
            if (!cartItemRepository.existsById(id)) {
                return ResponseEntity.badRequest().body("Cart item not found");
            }

            cartItemRepository.deleteById(id);
            return ResponseEntity.ok("Cart item removed successfully");

        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error removing cart item: " + e.getMessage());
        }
    }

    @Transactional
    @DeleteMapping("/clear/{email}")
    public ResponseEntity<?> clearCart(@PathVariable String email) {
        try {
            cartItemRepository.deleteCartItemsByUserEmail(email);
            return ResponseEntity.ok("Cart cleared successfully");
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error clearing cart: " + e.getMessage());
        }
    }
}