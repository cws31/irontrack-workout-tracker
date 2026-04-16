package com.workouttracker.controller;

import com.workouttracker.dto.ApiResponse;
import com.workouttracker.dto.UserResponse;
import com.workouttracker.model.Exercise;
import com.workouttracker.service.ExerciseService;
import com.workouttracker.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/admin")
@PreAuthorize("hasRole('ADMIN')")
@RequiredArgsConstructor
public class AdminController {
    
    private final UserService userService;
    private final ExerciseService exerciseService;
    
    // User Management
    @GetMapping("/users")
    public ResponseEntity<ApiResponse<List<UserResponse>>> getAllUsers() {
        List<UserResponse> users = userService.getAllUsers();
        return ResponseEntity.ok(ApiResponse.success(users));
    }
    
    @DeleteMapping("/users/{userId}")
    public ResponseEntity<ApiResponse<Void>> deleteUser(@PathVariable String userId) {
        userService.deleteUser(userId);
        return ResponseEntity.ok(ApiResponse.success("User deleted successfully", null));
    }
    
    @PutMapping("/users/{userId}/status")
    public ResponseEntity<ApiResponse<Void>> toggleUserStatus(
            @PathVariable String userId,
            @RequestBody Map<String, Boolean> body) {
        userService.toggleUserStatus(userId, body.get("enabled"));
        return ResponseEntity.ok(ApiResponse.success("User status updated", null));
    }
    
    // Exercise Management
    @PostMapping("/exercises")
    public ResponseEntity<ApiResponse<Exercise>> createPublicExercise(@RequestBody Exercise exercise) {
        exercise.setCustom(false);
        Exercise created = exerciseService.createExercise(exercise);
        return ResponseEntity.ok(ApiResponse.success("Exercise created successfully", created));
    }
    
    @PutMapping("/exercises/{id}")
    public ResponseEntity<ApiResponse<Exercise>> updateExercise(
            @PathVariable String id,
            @RequestBody Exercise exercise) {
        Exercise updated = exerciseService.updateExercise(id, exercise);
        return ResponseEntity.ok(ApiResponse.success("Exercise updated successfully", updated));
    }
    
    @DeleteMapping("/exercises/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteExercise(@PathVariable String id) {
        exerciseService.deleteExercise(id);
        return ResponseEntity.ok(ApiResponse.success("Exercise deleted successfully", null));
    }
}
