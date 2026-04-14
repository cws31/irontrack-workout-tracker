package com.workouttracker.model;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class WorkoutExercise {
    private String exerciseId;
    
    private String exerciseName;
    
    private List<ExerciseSet> sets;
    
    private String notes;
    
    private Integer restSeconds;
}
