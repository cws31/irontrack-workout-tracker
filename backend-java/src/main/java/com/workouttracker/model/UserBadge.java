package com.workouttracker.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "user_badges")
public class UserBadge {
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private String id;

    @Column(name = "user_id", nullable = false)
    private String userId;

    @Column(name = "badge_type", nullable = false)
    @Enumerated(EnumType.STRING)
    private BadgeType badgeType;

    @Column(name = "badge_name")
    private String badgeName;

    @Column(name = "badge_description")
    private String badgeDescription;

    @Column(name = "streak_milestone")
    private Integer streakMilestone;

    @CreationTimestamp
    @Column(name = "earned_at", updatable = false)
    private LocalDateTime earnedAt;

    public enum BadgeType {
        STREAK_3, STREAK_7, STREAK_14, STREAK_30, STREAK_60, STREAK_100,
        FIRST_WORKOUT, WORKOUTS_10, WORKOUTS_50, WORKOUTS_100,
        FIRST_PR, PR_MASTER
    }
}
