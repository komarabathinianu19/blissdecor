// package com.blissdecor.backend.controller;

// import com.blissdecor.backend.entity.UserProfile;
// import com.blissdecor.backend.repository.UserProfileRepository;
// import org.springframework.beans.factory.annotation.Autowired;
// import org.springframework.http.ResponseEntity;
// import org.springframework.web.bind.annotation.*;

// import java.util.Optional;

// @RestController
// @RequestMapping("/api/profile")
// @CrossOrigin(origins = "*")
// public class UserProfileController {

//     @Autowired
//     private UserProfileRepository userProfileRepository;

//     @GetMapping("/test")
//     public String testApi() {
//         return "Profile API is working";
//     }

//     @PostMapping("/save")
//     public ResponseEntity<?> saveProfile(@RequestBody UserProfile userProfile) {
//         try {
//             Optional<UserProfile> existingProfile = userProfileRepository.findByEmail(userProfile.getEmail());

//             if (existingProfile.isPresent()) {
//                 UserProfile existing = existingProfile.get();
//                 existing.setFullName(userProfile.getFullName());
//                 existing.setPhone(userProfile.getPhone());
//                 existing.setGender(userProfile.getGender());
//                 existing.setDob(userProfile.getDob());
//                 existing.setAddress(userProfile.getAddress());
//                 existing.setProfileImage(userProfile.getProfileImage());

//                 UserProfile updated = userProfileRepository.save(existing);
//                 return ResponseEntity.ok(updated);
//             } else {
//                 UserProfile saved = userProfileRepository.save(userProfile);
//                 return ResponseEntity.ok(saved);
//             }
//         } catch (Exception e) {
//             return ResponseEntity.badRequest().body("Error saving profile: " + e.getMessage());
//         }
//     }

//     @GetMapping("/{email}")
//     public ResponseEntity<?> getProfileByEmail(@PathVariable String email) {
//         Optional<UserProfile> profile = userProfileRepository.findByEmail(email);

//         if (profile.isPresent()) {
//             return ResponseEntity.ok(profile.get());
//         } else {
//             return ResponseEntity.badRequest().body("Profile not found");
//         }
//     }
// }  





















// package com.blissdecor.backend.controller;

// import com.blissdecor.backend.entity.UserProfile;
// import com.blissdecor.backend.repository.UserProfileRepository;
// import org.springframework.beans.factory.annotation.Autowired;
// import org.springframework.http.ResponseEntity;
// import org.springframework.web.bind.annotation.*;

// import java.util.Optional;

// @RestController
// @RequestMapping("/api/profile")
// @CrossOrigin(origins = "*")
// public class UserProfileController {

//     @Autowired
//     private UserProfileRepository userProfileRepository;

//     @GetMapping("/test")
//     public String testApi() {
//         return "Profile API is working";
//     }

//     @PostMapping("/save")
//     public ResponseEntity<?> saveProfile(@RequestBody UserProfile userProfile) {
//         try {
//             if (userProfile.getFullName() == null || userProfile.getFullName().trim().isEmpty()) {
//                 return ResponseEntity.badRequest().body("Full name is required");
//             }

//             if (userProfile.getEmail() == null || userProfile.getEmail().trim().isEmpty()) {
//                 return ResponseEntity.badRequest().body("Email is required");
//             }

//             Optional<UserProfile> existingProfile = userProfileRepository.findByEmail(userProfile.getEmail());

//             if (existingProfile.isPresent()) {
//                 UserProfile existing = existingProfile.get();
//                 existing.setFullName(userProfile.getFullName());
//                 existing.setPhone(userProfile.getPhone());
//                 existing.setGender(userProfile.getGender());
//                 existing.setDob(userProfile.getDob());
//                 existing.setAddress(userProfile.getAddress());
//                 existing.setProfileImage(userProfile.getProfileImage());

//                 UserProfile updated = userProfileRepository.save(existing);
//                 return ResponseEntity.ok(updated);
//             } else {
//                 UserProfile saved = userProfileRepository.save(userProfile);
//                 return ResponseEntity.ok(saved);
//             }
//         } catch (Exception e) {
//             return ResponseEntity.badRequest().body("Error saving profile: " + e.getMessage());
//         }
//     }

//     @GetMapping("/{email}")
//     public ResponseEntity<?> getProfileByEmail(@PathVariable String email) {
//         Optional<UserProfile> profile = userProfileRepository.findByEmail(email);

//         if (profile.isPresent()) {
//             return ResponseEntity.ok(profile.get());
//         } else {
//             return ResponseEntity.badRequest().body("Profile not found");
//         }
//     }
// }  

















package com.blissdecor.backend.controller;

import com.blissdecor.backend.repository.LoginRequest;
import com.blissdecor.backend.entity.UserProfile;
import com.blissdecor.backend.repository.UserProfileRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/profile")
@CrossOrigin(origins = "*")
public class UserProfileController {

    @Autowired
    private UserProfileRepository userProfileRepository;

    @GetMapping("/test")
    public String testApi() {
        return "Profile API is working";
    }

    @PostMapping("/register")
    public ResponseEntity<?> registerUser(@RequestBody UserProfile userProfile) {
        try {
            if (userProfile.getFullName() == null || userProfile.getFullName().trim().isEmpty()) {
                return ResponseEntity.badRequest().body("Full name is required");
            }

            if (userProfile.getEmail() == null || userProfile.getEmail().trim().isEmpty()) {
                return ResponseEntity.badRequest().body("Email is required");
            }

            if (userProfile.getPassword() == null || userProfile.getPassword().trim().isEmpty()) {
                return ResponseEntity.badRequest().body("Password is required");
            }

            Optional<UserProfile> existingProfile = userProfileRepository.findByEmail(userProfile.getEmail());
            if (existingProfile.isPresent()) {
                return ResponseEntity.badRequest().body("Email already exists");
            }

            if (userProfile.getRole() == null || userProfile.getRole().trim().isEmpty()) {
                userProfile.setRole("CUSTOMER");
            }

            UserProfile saved = userProfileRepository.save(userProfile);
            return ResponseEntity.ok(saved);

        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error registering user: " + e.getMessage());
        }
    }

    @PostMapping("/login")
    public ResponseEntity<?> loginUser(@RequestBody LoginRequest loginRequest) {
        try {
            Optional<UserProfile> user = userProfileRepository.findByEmailAndPassword(
                    loginRequest.getEmail(),
                    loginRequest.getPassword()
            );

            if (user.isEmpty()) {
                return ResponseEntity.badRequest().body("Invalid email or password");
            }

            UserProfile loggedInUser = user.get();

            Map<String, Object> response = new HashMap<>();
            response.put("id", loggedInUser.getId());
            response.put("fullName", loggedInUser.getFullName());
            response.put("email", loggedInUser.getEmail());
            response.put("role", loggedInUser.getRole());
            response.put("phone", loggedInUser.getPhone());
            response.put("gender", loggedInUser.getGender());
            response.put("dob", loggedInUser.getDob());
            response.put("address", loggedInUser.getAddress());
            response.put("profileImage", loggedInUser.getProfileImage());

            return ResponseEntity.ok(response);

        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Login failed: " + e.getMessage());
        }
    }

    @PostMapping("/save")
    public ResponseEntity<?> saveProfile(@RequestBody UserProfile userProfile) {
        try {
            if (userProfile.getFullName() == null || userProfile.getFullName().trim().isEmpty()) {
                return ResponseEntity.badRequest().body("Full name is required");
            }

            if (userProfile.getEmail() == null || userProfile.getEmail().trim().isEmpty()) {
                return ResponseEntity.badRequest().body("Email is required");
            }

            Optional<UserProfile> existingProfile = userProfileRepository.findByEmail(userProfile.getEmail());

            if (existingProfile.isPresent()) {
                UserProfile existing = existingProfile.get();
                existing.setFullName(userProfile.getFullName());
                existing.setPhone(userProfile.getPhone());
                existing.setGender(userProfile.getGender());
                existing.setDob(userProfile.getDob());
                existing.setAddress(userProfile.getAddress());
                existing.setProfileImage(userProfile.getProfileImage());

                UserProfile updated = userProfileRepository.save(existing);
                return ResponseEntity.ok(updated);
            } else {
                if (userProfile.getPassword() == null || userProfile.getPassword().trim().isEmpty()) {
                    userProfile.setPassword("1234");
                }

                if (userProfile.getRole() == null || userProfile.getRole().trim().isEmpty()) {
                    userProfile.setRole("CUSTOMER");
                }

                UserProfile saved = userProfileRepository.save(userProfile);
                return ResponseEntity.ok(saved);
            }
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error saving profile: " + e.getMessage());
        }
    }

    @GetMapping("/{email}")
    public ResponseEntity<?> getProfileByEmail(@PathVariable String email) {
        Optional<UserProfile> profile = userProfileRepository.findByEmail(email);

        if (profile.isPresent()) {
            return ResponseEntity.ok(profile.get());
        } else {
            return ResponseEntity.badRequest().body("Profile not found");
        }
    }
}