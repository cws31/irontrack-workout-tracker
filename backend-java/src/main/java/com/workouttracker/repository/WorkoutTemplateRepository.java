package com.workouttracker.repository;

import com.workouttracker.model.WorkoutTemplate;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface WorkoutTemplateRepository extends JpaRepository<WorkoutTemplate, String> {
    List<WorkoutTemplate> findByUserId(String userId);
    List<WorkoutTemplate> findByUserIdOrderByUseCountDesc(String userId);
}
