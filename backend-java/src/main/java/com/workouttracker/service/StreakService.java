package com.workouttracker.service;

import com.workouttracker.model.UserBadge;
import com.workouttracker.model.UserStreak;
import com.workouttracker.repository.UserBadgeRepository;
import com.workouttracker.repository.UserStreakRepository;
import com.workouttracker.repository.WorkoutRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
@Slf4j
public class StreakService {

    private final UserStreakRepository streakRepository;
    private final UserBadgeRepository badgeRepository;
    private final WorkoutRepository workoutRepository;

    private static final Map<Integer, UserBadge.BadgeType> STREAK_BADGES = Map.of(
        3, UserBadge.BadgeType.STREAK_3,
        7, UserBadge.BadgeType.STREAK_7,
        14, UserBadge.BadgeType.STREAK_14,
        30, UserBadge.BadgeType.STREAK_30,
        60, UserBadge.BadgeType.STREAK_60,
        100, UserBadge.BadgeType.STREAK_100
    );

    private static final Map<UserBadge.BadgeType, String[]> BADGE_INFO = Map.ofEntries(
        Map.entry(UserBadge.BadgeType.STREAK_3, new String[]{"Spark", "3-day workout streak"}),
        Map.entry(UserBadge.BadgeType.STREAK_7, new String[]{"Week Warrior", "7-day workout streak"}),
        Map.entry(UserBadge.BadgeType.STREAK_14, new String[]{"Fortnight Fighter", "14-day workout streak"}),
        Map.entry(UserBadge.BadgeType.STREAK_30, new String[]{"Monthly Machine", "30-day workout streak"}),
        Map.entry(UserBadge.BadgeType.STREAK_60, new String[]{"Iron Will", "60-day workout streak"}),
        Map.entry(UserBadge.BadgeType.STREAK_100, new String[]{"Century Legend", "100-day workout streak"}),
        Map.entry(UserBadge.BadgeType.FIRST_WORKOUT, new String[]{"First Step", "Completed first workout"}),
        Map.entry(UserBadge.BadgeType.WORKOUTS_10, new String[]{"Getting Serious", "10 workouts completed"}),
        Map.entry(UserBadge.BadgeType.WORKOUTS_50, new String[]{"Half Century", "50 workouts completed"}),
        Map.entry(UserBadge.BadgeType.WORKOUTS_100, new String[]{"Centurion", "100 workouts completed"}),
        Map.entry(UserBadge.BadgeType.FIRST_PR, new String[]{"Record Breaker", "Set first personal record"}),
        Map.entry(UserBadge.BadgeType.PR_MASTER, new String[]{"PR Master", "Set 10+ personal records"})
    );

    public UserStreak getStreak(String userId) {
        return streakRepository.findByUserId(userId)
                .orElse(UserStreak.builder().userId(userId).currentStreak(0).longestStreak(0).totalWorkoutDays(0).build());
    }

    public List<UserBadge> getBadges(String userId) {
        return badgeRepository.findByUserId(userId);
    }

    @Transactional
    public UserStreak updateStreakOnWorkout(String userId, LocalDate workoutDate) {
        UserStreak streak = streakRepository.findByUserId(userId)
                .orElse(UserStreak.builder().userId(userId).currentStreak(0).longestStreak(0).totalWorkoutDays(0).build());

        LocalDate lastDate = streak.getLastWorkoutDate();

        if (lastDate != null && lastDate.equals(workoutDate)) {
            return streak; // already counted today
        }

        streak.setTotalWorkoutDays(streak.getTotalWorkoutDays() + 1);

        if (lastDate == null) {
            // First workout ever
            streak.setCurrentStreak(1);
            streak.setStreakStartDate(workoutDate);
            awardBadge(userId, UserBadge.BadgeType.FIRST_WORKOUT);
        } else if (lastDate.plusDays(1).equals(workoutDate)) {
            // Consecutive day
            streak.setCurrentStreak(streak.getCurrentStreak() + 1);
        } else if (lastDate.plusDays(2).equals(workoutDate)) {
            // Allowing 1-day gap for rest day tolerance
            streak.setCurrentStreak(streak.getCurrentStreak() + 1);
        } else {
            // Streak broken
            streak.setCurrentStreak(1);
            streak.setStreakStartDate(workoutDate);
        }

        streak.setLastWorkoutDate(workoutDate);

        if (streak.getCurrentStreak() > streak.getLongestStreak()) {
            streak.setLongestStreak(streak.getCurrentStreak());
        }

        streak = streakRepository.save(streak);

        // Check streak badges
        for (Map.Entry<Integer, UserBadge.BadgeType> entry : STREAK_BADGES.entrySet()) {
            if (streak.getCurrentStreak() >= entry.getKey()) {
                awardBadge(userId, entry.getValue());
            }
        }

        // Check workout count badges
        long totalWorkouts = workoutRepository.countByUserId(userId);
        if (totalWorkouts >= 10) awardBadge(userId, UserBadge.BadgeType.WORKOUTS_10);
        if (totalWorkouts >= 50) awardBadge(userId, UserBadge.BadgeType.WORKOUTS_50);
        if (totalWorkouts >= 100) awardBadge(userId, UserBadge.BadgeType.WORKOUTS_100);

        return streak;
    }

    public void awardBadge(String userId, UserBadge.BadgeType type) {
        if (badgeRepository.existsByUserIdAndBadgeType(userId, type)) return;

        String[] info = BADGE_INFO.getOrDefault(type, new String[]{"Badge", "Achievement unlocked"});

        UserBadge badge = UserBadge.builder()
                .userId(userId)
                .badgeType(type)
                .badgeName(info[0])
                .badgeDescription(info[1])
                .streakMilestone(STREAK_BADGES.entrySet().stream()
                        .filter(e -> e.getValue() == type)
                        .map(Map.Entry::getKey)
                        .findFirst().orElse(null))
                .build();

        badgeRepository.save(badge);
        log.info("Badge awarded to user {}: {} - {}", userId, info[0], info[1]);
    }
}
