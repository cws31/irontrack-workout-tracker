package com.workouttracker.service;

import com.workouttracker.exception.ResourceNotFoundException;
import com.workouttracker.model.Exercise;
import com.workouttracker.repository.ExerciseRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class ExerciseService {
    
    private final ExerciseRepository exerciseRepository;
    
    public Exercise createExercise(Exercise exercise) {
        exercise.setCreatedAt(LocalDateTime.now());
        return exerciseRepository.save(exercise);
    }
    
    public Exercise getExerciseById(String id) {
        return exerciseRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Exercise not found"));
    }
    
    public List<Exercise> getAllExercises() {
        return exerciseRepository.findAll();
    }
    
    public List<Exercise> getPublicExercises() {
        return exerciseRepository.findByIsCustom(false);
    }
    
    public List<Exercise> getUserCustomExercises(String userId) {
        return exerciseRepository.findByCreatedBy(userId);
    }
    
    public List<Exercise> getExercisesByCategory(Exercise.ExerciseCategory category) {
        return exerciseRepository.findByCategory(category);
    }
    
    public List<Exercise> getExercisesByMuscleGroup(String muscleGroup) {
        return exerciseRepository.findAll().stream()
                .filter(e -> e.getMuscleGroups() != null && e.getMuscleGroups().contains(muscleGroup))
                .toList();
    }
    
    public Exercise updateExercise(String id, Exercise updatedExercise) {
        Exercise exercise = exerciseRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Exercise not found"));
        
        if (updatedExercise.getName() != null) exercise.setName(updatedExercise.getName());
        if (updatedExercise.getDescription() != null) exercise.setDescription(updatedExercise.getDescription());
        if (updatedExercise.getCategory() != null) exercise.setCategory(updatedExercise.getCategory());
        if (updatedExercise.getMuscleGroups() != null) exercise.setMuscleGroups(updatedExercise.getMuscleGroups());
        if (updatedExercise.getImageUrl() != null) exercise.setImageUrl(updatedExercise.getImageUrl());
        if (updatedExercise.getVideoUrl() != null) exercise.setVideoUrl(updatedExercise.getVideoUrl());
        if (updatedExercise.getDifficulty() != null) exercise.setDifficulty(updatedExercise.getDifficulty());
        if (updatedExercise.getEquipment() != null) exercise.setEquipment(updatedExercise.getEquipment());
        
        exercise.setUpdatedAt(LocalDateTime.now());
        return exerciseRepository.save(exercise);
    }
    
    public void deleteExercise(String id) {
        if (!exerciseRepository.existsById(id)) {
            throw new ResourceNotFoundException("Exercise not found");
        }
        exerciseRepository.deleteById(id);
    }
}
