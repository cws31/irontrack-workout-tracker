package com.workouttracker.repository;

import com.workouttracker.model.Exercise;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ExerciseRepository extends MongoRepository<Exercise, String> {
    List<Exercise> findByCategory(Exercise.ExerciseCategory category);
    
    List<Exercise> findByIsCustom(boolean isCustom);
    
    List<Exercise> findByCreatedBy(String userId);
    
    List<Exercise> findByMuscleGroupsContaining(String muscleGroup);
}
