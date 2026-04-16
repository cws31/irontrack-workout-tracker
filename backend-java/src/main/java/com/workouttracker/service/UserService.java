package com.workouttracker.service;

import com.workouttracker.dto.UserResponse;
import com.workouttracker.exception.ResourceNotFoundException;
import com.workouttracker.model.User;
import com.workouttracker.repository.UserRepository;
import com.workouttracker.util.UserMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class UserService {
    
    private final UserRepository userRepository;
    
    public UserResponse getCurrentUser(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        return UserMapper.toUserResponse(user);
    }
    
    public UserResponse getUserById(String id) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        return UserMapper.toUserResponse(user);
    }
    
    public List<UserResponse> getAllUsers() {
        return userRepository.findAll().stream()
                .map(UserMapper::toUserResponse)
                .collect(Collectors.toList());
    }
    
    public UserResponse updateProfile(String userId, String firstName, String lastName, String profileImageUrl) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        
        if (firstName != null) user.setFirstName(firstName);
        if (lastName != null) user.setLastName(lastName);
        if (profileImageUrl != null) user.setProfileImageUrl(profileImageUrl);
        user.setUpdatedAt(LocalDateTime.now());
        
        user = userRepository.save(user);
        return UserMapper.toUserResponse(user);
    }
    
    public void upgradeSubscription(String userId, User.SubscriptionTier tier, String stripeCustomerId, String stripeSubscriptionId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        
        user.setSubscriptionTier(tier);
        user.setSubscriptionStartDate(LocalDateTime.now());
        user.setSubscriptionEndDate(LocalDateTime.now().plusMonths(1));
        user.setSubscriptionStatus(User.SubscriptionStatus.ACTIVE);
        user.setStripeCustomerId(stripeCustomerId);
        user.setStripeSubscriptionId(stripeSubscriptionId);
        user.setUpdatedAt(LocalDateTime.now());
        
        userRepository.save(user);
    }
    
    public void cancelSubscription(String userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        
        user.setSubscriptionStatus(User.SubscriptionStatus.CANCELLED);
        user.setUpdatedAt(LocalDateTime.now());
        
        userRepository.save(user);
    }
    
    public void deleteUser(String userId) {
        if (!userRepository.existsById(userId)) {
            throw new ResourceNotFoundException("User not found");
        }
        userRepository.deleteById(userId);
    }
    
    public void toggleUserStatus(String userId, boolean enabled) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        user.setEnabled(enabled);
        user.setUpdatedAt(LocalDateTime.now());
        userRepository.save(user);
    }
}
