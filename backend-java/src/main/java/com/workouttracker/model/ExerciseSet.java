package com.workouttracker.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "exercise_sets")
public class ExerciseSet {
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private String id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "workout_exercise_id")
    @JsonIgnore
    private WorkoutExercise workoutExercise;

    @Column(name = "set_number")
    private Integer setNumber;

    private Integer reps;

    private Double weight;

    @Column(name = "duration_seconds")
    private Integer durationSeconds;

    private Double distance;

    @Builder.Default
    private boolean completed = true;
}
