package com.workouttracker.controller;

import com.workouttracker.dto.ApiResponse;
import com.workouttracker.model.Workout;
import com.workouttracker.security.UserPrincipal;
import com.workouttracker.service.WorkoutService;
import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/workouts")
@RequiredArgsConstructor
public class WorkoutController {
    
    private final WorkoutService workoutService;
    
    @PostMapping
    public ResponseEntity<ApiResponse<Workout>> createWorkout(
            @RequestBody Workout workout,
            @AuthenticationPrincipal UserPrincipal userPrincipal) {
        String userId = userPrincipal.getUser().getId();
        Workout created = workoutService.createWorkout(workout, userId);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.success("Workout created successfully", created));
    }
    
    @GetMapping
    public ResponseEntity<ApiResponse<List<Workout>>> getUserWorkouts(
            @AuthenticationPrincipal UserPrincipal userPrincipal) {
        String userId = userPrincipal.getUser().getId();
        List<Workout> workouts = workoutService.getUserWorkouts(userId);
        return ResponseEntity.ok(ApiResponse.success(workouts));
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<Workout>> getWorkoutById(
            @PathVariable String id,
            @AuthenticationPrincipal UserPrincipal userPrincipal) {
        String userId = userPrincipal.getUser().getId();
        Workout workout = workoutService.getWorkoutById(id, userId);
        return ResponseEntity.ok(ApiResponse.success(workout));
    }
    
    @GetMapping("/range")
    public ResponseEntity<ApiResponse<List<Workout>>> getWorkoutsByDateRange(
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate startDate,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate endDate,
            @AuthenticationPrincipal UserPrincipal userPrincipal) {
        String userId = userPrincipal.getUser().getId();
        List<Workout> workouts = workoutService.getWorkoutsByDateRange(userId, startDate, endDate);
        return ResponseEntity.ok(ApiResponse.success(workouts));
    }
    
    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<Workout>> updateWorkout(
            @PathVariable String id,
            @RequestBody Workout workout,
            @AuthenticationPrincipal UserPrincipal userPrincipal) {
        String userId = userPrincipal.getUser().getId();
        Workout updated = workoutService.updateWorkout(id, userId, workout);
        return ResponseEntity.ok(ApiResponse.success("Workout updated successfully", updated));
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteWorkout(
            @PathVariable String id,
            @AuthenticationPrincipal UserPrincipal userPrincipal) {
        String userId = userPrincipal.getUser().getId();
        workoutService.deleteWorkout(id, userId);
        return ResponseEntity.ok(ApiResponse.success("Workout deleted successfully", null));
    }
}
