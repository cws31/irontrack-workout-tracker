package com.workouttracker.repository;

import com.workouttracker.model.Workout;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface WorkoutRepository extends JpaRepository<Workout, String> {
    List<Workout> findByUserId(String userId);
    List<Workout> findByUserIdOrderByWorkoutDateDesc(String userId);
    List<Workout> findByUserIdAndWorkoutDateBetween(String userId, LocalDate startDate, LocalDate endDate);
    List<Workout> findByUserIdAndStatus(String userId, Workout.WorkoutStatus status);
    long countByUserId(String userId);
}
