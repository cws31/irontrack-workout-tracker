package com.workouttracker.model;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.Id;
import org.springframework.data.annotation.LastModifiedDate;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Document(collection = "workouts")
public class Workout {
    @Id
    private String id;
    
    private String userId;
    
    private String name;
    
    private LocalDate workoutDate;
    
    private Integer durationMinutes;
    
    private String notes;
    
    private List<WorkoutExercise> exercises;
    
    @Builder.Default
    private WorkoutStatus status = WorkoutStatus.COMPLETED;
    
    private Integer caloriesBurned;
    
    @CreatedDate
    private LocalDateTime createdAt;
    
    @LastModifiedDate
    private LocalDateTime updatedAt;
    
    public enum WorkoutStatus {
        PLANNED, IN_PROGRESS, COMPLETED, CANCELLED
    }
}
