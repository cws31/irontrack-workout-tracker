package com.workouttracker.model;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.Id;
import org.springframework.data.annotation.LastModifiedDate;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.LocalDateTime;
import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Document(collection = "exercises")
public class Exercise {
    @Id
    private String id;
    
    private String name;
    
    private String description;
    
    private ExerciseCategory category;
    
    private List<String> muscleGroups;
    
    private String imageUrl;
    
    private String videoUrl;
    
    private DifficultyLevel difficulty;
    
    private EquipmentType equipment;
    
    @Builder.Default
    private boolean isCustom = false;
    
    private String createdBy; // userId if custom exercise
    
    @CreatedDate
    private LocalDateTime createdAt;
    
    @LastModifiedDate
    private LocalDateTime updatedAt;
    
    public enum ExerciseCategory {
        STRENGTH, CARDIO, FLEXIBILITY, BALANCE, SPORTS
    }
    
    public enum DifficultyLevel {
        BEGINNER, INTERMEDIATE, ADVANCED, EXPERT
    }
    
    public enum EquipmentType {
        NONE, DUMBBELLS, BARBELL, MACHINE, CABLE, KETTLEBELL, RESISTANCE_BAND, OTHER
    }
}
