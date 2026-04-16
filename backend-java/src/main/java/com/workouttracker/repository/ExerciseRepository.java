package com.workouttracker.repository;

import com.workouttracker.model.Exercise;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ExerciseRepository extends JpaRepository<Exercise, String> {
    List<Exercise> findByCategory(Exercise.ExerciseCategory category);
    List<Exercise> findByIsCustom(boolean isCustom);
    List<Exercise> findByCreatedBy(String userId);
}
