package com.workouttracker.dto;

import com.workouttracker.model.User;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.Set;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class UserResponse {
    private String id;
    private String email;
    private String firstName;
    private String lastName;
    private String profileImageUrl;
    private Set<User.Role> roles;
    private User.SubscriptionTier subscriptionTier;
    private LocalDateTime subscriptionStartDate;
    private LocalDateTime subscriptionEndDate;
    private User.SubscriptionStatus subscriptionStatus;
    private boolean enabled;
    private boolean emailVerified;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
