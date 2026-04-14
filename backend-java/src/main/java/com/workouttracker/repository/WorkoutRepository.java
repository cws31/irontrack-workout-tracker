package com.workouttracker.repository;

import com.workouttracker.model.Workout;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface WorkoutRepository extends MongoRepository<Workout, String> {
    List<Workout> findByUserId(String userId);
    
    List<Workout> findByUserIdOrderByWorkoutDateDesc(String userId);
    
    List<Workout> findByUserIdAndWorkoutDateBetween(String userId, LocalDate startDate, LocalDate endDate);
    
    List<Workout> findByUserIdAndStatus(String userId, Workout.WorkoutStatus status);
}
