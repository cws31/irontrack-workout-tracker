package com.workouttracker.controller;

import com.workouttracker.dto.ApiResponse;
import com.workouttracker.model.Exercise;
import com.workouttracker.security.UserPrincipal;
import com.workouttracker.service.ExerciseService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/exercises")
@RequiredArgsConstructor
public class ExerciseController {
    
    private final ExerciseService exerciseService;
    
    @GetMapping("/public")
    public ResponseEntity<ApiResponse<List<Exercise>>> getPublicExercises() {
        List<Exercise> exercises = exerciseService.getPublicExercises();
        return ResponseEntity.ok(ApiResponse.success(exercises));
    }
    
    @GetMapping
    public ResponseEntity<ApiResponse<List<Exercise>>> getAllExercises() {
        List<Exercise> exercises = exerciseService.getAllExercises();
        return ResponseEntity.ok(ApiResponse.success(exercises));
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<Exercise>> getExerciseById(@PathVariable String id) {
        Exercise exercise = exerciseService.getExerciseById(id);
        return ResponseEntity.ok(ApiResponse.success(exercise));
    }
    
    @GetMapping("/category/{category}")
    public ResponseEntity<ApiResponse<List<Exercise>>> getExercisesByCategory(
            @PathVariable Exercise.ExerciseCategory category) {
        List<Exercise> exercises = exerciseService.getExercisesByCategory(category);
        return ResponseEntity.ok(ApiResponse.success(exercises));
    }
    
    @GetMapping("/muscle/{muscleGroup}")
    public ResponseEntity<ApiResponse<List<Exercise>>> getExercisesByMuscleGroup(
            @PathVariable String muscleGroup) {
        List<Exercise> exercises = exerciseService.getExercisesByMuscleGroup(muscleGroup);
        return ResponseEntity.ok(ApiResponse.success(exercises));
    }
    
    @GetMapping("/custom")
    public ResponseEntity<ApiResponse<List<Exercise>>> getUserCustomExercises(
            @AuthenticationPrincipal UserPrincipal userPrincipal) {
        String userId = userPrincipal.getUser().getId();
        List<Exercise> exercises = exerciseService.getUserCustomExercises(userId);
        return ResponseEntity.ok(ApiResponse.success(exercises));
    }
    
    @PostMapping
    public ResponseEntity<ApiResponse<Exercise>> createExercise(
            @RequestBody Exercise exercise,
            @AuthenticationPrincipal UserPrincipal userPrincipal) {
        String userId = userPrincipal.getUser().getId();
        exercise.setCreatedBy(userId);
        exercise.setCustom(true);
        Exercise created = exerciseService.createExercise(exercise);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.success("Exercise created successfully", created));
    }
    
    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<Exercise>> updateExercise(
            @PathVariable String id,
            @RequestBody Exercise exercise) {
        Exercise updated = exerciseService.updateExercise(id, exercise);
        return ResponseEntity.ok(ApiResponse.success("Exercise updated successfully", updated));
    }
    
    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<Void>> deleteExercise(@PathVariable String id) {
        exerciseService.deleteExercise(id);
        return ResponseEntity.ok(ApiResponse.success("Exercise deleted successfully", null));
    }
}
