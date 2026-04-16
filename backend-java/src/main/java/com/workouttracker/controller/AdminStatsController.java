package com.workouttracker.controller;

import com.workouttracker.dto.ApiResponse;
import com.workouttracker.repository.ExerciseRepository;
import com.workouttracker.repository.UserRepository;
import com.workouttracker.repository.WorkoutRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/admin/stats")
@PreAuthorize("hasRole('ADMIN')")
@RequiredArgsConstructor
public class AdminStatsController {

    private final UserRepository userRepository;
    private final WorkoutRepository workoutRepository;
    private final ExerciseRepository exerciseRepository;

    @GetMapping
    public ApiResponse<Map<String, Object>> getAdminStats() {
        Map<String, Object> stats = new HashMap<>();

        stats.put("totalUsers", userRepository.count());
        stats.put("totalWorkouts", workoutRepository.count());
        stats.put("totalExercises", exerciseRepository.count());

        return ApiResponse.success(stats);
    }
}
