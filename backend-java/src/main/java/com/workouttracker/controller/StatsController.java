package com.workouttracker.controller;

import com.workouttracker.dto.ApiResponse;
import com.workouttracker.model.PersonalRecord;
import com.workouttracker.model.Workout;
import com.workouttracker.repository.PersonalRecordRepository;
import com.workouttracker.repository.WorkoutRepository;
import com.workouttracker.security.UserPrincipal;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.*;

@RestController
@RequestMapping("/stats")
@RequiredArgsConstructor
public class StatsController {

    private final WorkoutRepository workoutRepository;
    private final PersonalRecordRepository personalRecordRepository;

    @GetMapping("/dashboard")
    public ApiResponse<Map<String, Object>> getDashboardStats(
            @AuthenticationPrincipal UserPrincipal userPrincipal) {

        String userId = userPrincipal.getUser().getId();
        Map<String, Object> stats = new HashMap<>();

        // Total workouts
        long totalWorkouts = workoutRepository.countByUserId(userId);
        stats.put("totalWorkouts", totalWorkouts);

        // This week workouts
        LocalDate weekStart = LocalDate.now().minusDays(7);
        List<Workout> weekWorkouts = workoutRepository
                .findByUserIdAndWorkoutDateBetween(userId, weekStart, LocalDate.now());
        stats.put("weeklyWorkouts", weekWorkouts.size());

        // Total duration this week
        int weeklyMinutes = weekWorkouts.stream()
                .filter(w -> w.getDurationMinutes() != null)
                .mapToInt(Workout::getDurationMinutes)
                .sum();
        stats.put("weeklyMinutes", weeklyMinutes);

        // Personal records count
        List<PersonalRecord> prs = personalRecordRepository.findByUserId(userId);
        stats.put("personalRecords", prs.size());

        // Recent workouts (last 5)
        List<Workout> recent = workoutRepository.findByUserIdOrderByWorkoutDateDesc(userId);
        stats.put("recentWorkouts", recent.stream().limit(5).toList());

        // Monthly workout data (last 6 months)
        List<Map<String, Object>> monthlyData = new ArrayList<>();
        for (int i = 5; i >= 0; i--) {
            LocalDate monthStart = LocalDate.now().minusMonths(i).withDayOfMonth(1);
            LocalDate monthEnd = monthStart.plusMonths(1).minusDays(1);
            List<Workout> monthWorkouts = workoutRepository
                    .findByUserIdAndWorkoutDateBetween(userId, monthStart, monthEnd);
            Map<String, Object> monthEntry = new HashMap<>();
            monthEntry.put("month", monthStart.getMonth().toString());
            monthEntry.put("count", monthWorkouts.size());
            int totalMin = monthWorkouts.stream()
                    .filter(w -> w.getDurationMinutes() != null)
                    .mapToInt(Workout::getDurationMinutes).sum();
            monthEntry.put("minutes", totalMin);
            monthlyData.add(monthEntry);
        }
        stats.put("monthlyData", monthlyData);

        return ApiResponse.success(stats);
    }

    @GetMapping("/calendar")
    public ApiResponse<List<Map<String, Object>>> getCalendarData(
            @RequestParam int year,
            @RequestParam int month,
            @AuthenticationPrincipal UserPrincipal userPrincipal) {

        String userId = userPrincipal.getUser().getId();
        LocalDate start = LocalDate.of(year, month, 1);
        LocalDate end = start.plusMonths(1).minusDays(1);

        List<Workout> workouts = workoutRepository.findByUserIdAndWorkoutDateBetween(userId, start, end);
        List<Map<String, Object>> calendarData = new ArrayList<>();

        for (Workout w : workouts) {
            Map<String, Object> entry = new HashMap<>();
            entry.put("id", w.getId());
            entry.put("name", w.getName());
            entry.put("date", w.getWorkoutDate().toString());
            entry.put("duration", w.getDurationMinutes());
            entry.put("status", w.getStatus().name());
            entry.put("exerciseCount", w.getExercises() != null ? w.getExercises().size() : 0);
            calendarData.add(entry);
        }

        return ApiResponse.success(calendarData);
    }
}
