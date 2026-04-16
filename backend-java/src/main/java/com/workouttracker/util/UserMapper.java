package com.workouttracker.util;

import com.workouttracker.dto.UserResponse;
import com.workouttracker.model.User;

import java.util.stream.Collectors;

public class UserMapper {
    
    public static UserResponse toUserResponse(User user) {
        return UserResponse.builder()
                .id(user.getId())
                .email(user.getEmail())
                .firstName(user.getFirstName())
                .lastName(user.getLastName())
                .profileImageUrl(user.getProfileImageUrl())
                .roles(user.getRoles())
                .subscriptionTier(user.getSubscriptionTier())
                .subscriptionStartDate(user.getSubscriptionStartDate())
                .subscriptionEndDate(user.getSubscriptionEndDate())
                .subscriptionStatus(user.getSubscriptionStatus())
                .enabled(user.isEnabled())
                .emailVerified(user.isEmailVerified())
                .createdAt(user.getCreatedAt())
                .updatedAt(user.getUpdatedAt())
                .build();
    }
}
