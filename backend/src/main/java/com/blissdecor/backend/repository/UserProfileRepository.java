// package com.blissdecor.backend.repository;

// import com.blissdecor.backend.entity.UserProfile;
// import org.springframework.data.jpa.repository.JpaRepository;

// import java.util.Optional;

// public interface UserProfileRepository extends JpaRepository<UserProfile, Long> {
//     Optional<UserProfile> findByEmail(String email);
// }   














package com.blissdecor.backend.repository;

import com.blissdecor.backend.entity.UserProfile;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface UserProfileRepository extends JpaRepository<UserProfile, Long> {
    Optional<UserProfile> findByEmail(String email);
    Optional<UserProfile> findByEmailAndPassword(String email, String password);
}