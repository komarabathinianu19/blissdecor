// package com.blissdecor.backend.entity;

// import jakarta.persistence.*;
// import java.time.LocalDate;

// @Entity
// @Table(name = "user_profiles")
// public class UserProfile {

//     @Id
//     @GeneratedValue(strategy = GenerationType.IDENTITY)
//     private Long id;

//     @Column(name = "full_name", nullable = false)
//     private String fullName;

//     @Column(nullable = false, unique = true)
//     private String email;

//     private String phone;

//     private String gender;

//     private LocalDate dob;

//     @Column(columnDefinition = "TEXT")
//     private String address;

//     @Column(name = "profile_image", columnDefinition = "LONGTEXT")
//     private String profileImage;

//     public UserProfile() {
//     }

//     public Long getId() {
//         return id;
//     }

//     public String getFullName() {
//         return fullName;
//     }

//     public String getEmail() {
//         return email;
//     }

//     public String getPhone() {
//         return phone;
//     }

//     public String getGender() {
//         return gender;
//     }

//     public LocalDate getDob() {
//         return dob;
//     }

//     public String getAddress() {
//         return address;
//     }

//     public String getProfileImage() {
//         return profileImage;
//     }

//     public void setId(Long id) {
//         this.id = id;
//     }

//     public void setFullName(String fullName) {
//         this.fullName = fullName;
//     }

//     public void setEmail(String email) {
//         this.email = email;
//     }

//     public void setPhone(String phone) {
//         this.phone = phone;
//     }

//     public void setGender(String gender) {
//         this.gender = gender;
//     }

//     public void setDob(LocalDate dob) {
//         this.dob = dob;
//     }

//     public void setAddress(String address) {
//         this.address = address;
//     }

//     public void setProfileImage(String profileImage) {
//         this.profileImage = profileImage;
//     }
// }  

















// package com.blissdecor.backend.entity;

// import jakarta.persistence.*;
// import java.time.LocalDate;

// @Entity
// @Table(name = "user_profiles")
// public class UserProfile {

//     @Id
//     @GeneratedValue(strategy = GenerationType.IDENTITY)
//     private Long id;

//     @Column(name = "full_name", nullable = false)
//     private String fullName;

//     @Column(nullable = false, unique = true)
//     private String email;

//     @Column(nullable = false)
//     private String password;

//     @Column(nullable = false)
//     private String role = "CUSTOMER";

//     private String phone;

//     private String gender;

//     private LocalDate dob;

//     @Column(columnDefinition = "TEXT")
//     private String address;

//     @Column(name = "profile_image", columnDefinition = "LONGTEXT")
//     private String profileImage;

//     public UserProfile() {
//     }

//     public Long getId() {
//         return id;
//     }

//     public String getFullName() {
//         return fullName;
//     }

//     public String getEmail() {
//         return email;
//     }

//     public String getPassword() {
//         return password;
//     }

//     public String getRole() {
//         return role;
//     }

//     public String getPhone() {
//         return phone;
//     }

//     public String getGender() {
//         return gender;
//     }

//     public LocalDate getDob() {
//         return dob;
//     }

//     public String getAddress() {
//         return address;
//     }

//     public String getProfileImage() {
//         return profileImage;
//     }

//     public void setId(Long id) {
//         this.id = id;
//     }

//     public void setFullName(String fullName) {
//         this.fullName = fullName;
//     }

//     public void setEmail(String email) {
//         this.email = email;
//     }

//     public void setPassword(String password) {
//         this.password = password;
//     }

//     public void setRole(String role) {
//         this.role = role;
//     }

//     public void setPhone(String phone) {
//         this.phone = phone;
//     }

//     public void setGender(String gender) {
//         this.gender = gender;
//     }

//     public void setDob(LocalDate dob) {
//         this.dob = dob;
//     }

//     public void setAddress(String address) {
//         this.address = address;
//     }

//     public void setProfileImage(String profileImage) {
//         this.profileImage = profileImage;
//     }
// }  






















package com.blissdecor.backend.entity;

import jakarta.persistence.*;
import java.time.LocalDate;

@Entity
@Table(name = "user_profiles")
public class UserProfile {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "full_name", nullable = false)
    private String fullName;

    @Column(nullable = false, unique = true)
    private String email;

    @Column(nullable = false)
    private String password;

    @Column(nullable = false)
    private String role = "CUSTOMER";

    private String phone;
    private String gender;
    private LocalDate dob;

    @Column(columnDefinition = "TEXT")
    private String address;

    @Column(name = "profile_image", columnDefinition = "LONGTEXT")
    private String profileImage;

    public UserProfile() {}

    public Long getId() { return id; }
    public String getFullName() { return fullName; }
    public String getEmail() { return email; }
    public String getPassword() { return password; }
    public String getRole() { return role; }
    public String getPhone() { return phone; }
    public String getGender() { return gender; }
    public LocalDate getDob() { return dob; }
    public String getAddress() { return address; }
    public String getProfileImage() { return profileImage; }

    public void setId(Long id) { this.id = id; }
    public void setFullName(String fullName) { this.fullName = fullName; }
    public void setEmail(String email) { this.email = email; }
    public void setPassword(String password) { this.password = password; }
    public void setRole(String role) { this.role = role; }
    public void setPhone(String phone) { this.phone = phone; }
    public void setGender(String gender) { this.gender = gender; }
    public void setDob(LocalDate dob) { this.dob = dob; }
    public void setAddress(String address) { this.address = address; }
    public void setProfileImage(String profileImage) { this.profileImage = profileImage; }
}