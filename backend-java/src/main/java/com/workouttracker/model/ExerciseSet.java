package com.workouttracker.model;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ExerciseSet {
    private Integer setNumber;
    
    private Integer reps;
    
    private Double weight; // in kg
    
    private Integer durationSeconds;
    
    private Double distance; // in km for cardio
    
    @Builder.Default
    private boolean completed = true;
}
