package com.workouttracker.service;

import com.workouttracker.exception.ResourceNotFoundException;
import com.workouttracker.model.ExerciseSet;
import com.workouttracker.model.Workout;
import com.workouttracker.model.WorkoutExercise;
import com.workouttracker.repository.WorkoutRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class WorkoutService {

    private final WorkoutRepository workoutRepository;
    private final PersonalRecordService personalRecordService;
    private final StreakService streakService;

    @Transactional
    public Workout createWorkout(Workout workout, String userId) {
        workout.setUserId(userId);

        // Set bidirectional relationships
        if (workout.getExercises() != null) {
            for (WorkoutExercise we : workout.getExercises()) {
                we.setWorkout(workout);
                if (we.getSets() != null) {
                    for (ExerciseSet s : we.getSets()) {
                        s.setWorkoutExercise(we);
                    }
                }
            }
        }

        Workout saved = workoutRepository.save(workout);

        if (saved.getStatus() == Workout.WorkoutStatus.COMPLETED) {
            personalRecordService.checkAndUpdateRecords(saved);
            if (saved.getWorkoutDate() != null) {
                streakService.updateStreakOnWorkout(userId, saved.getWorkoutDate());
            }
        }

        return saved;
    }

    public Workout getWorkoutById(String id, String userId) {
        Workout workout = workoutRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Workout not found"));
        if (!workout.getUserId().equals(userId)) {
            throw new ResourceNotFoundException("Workout not found");
        }
        return workout;
    }

    public List<Workout> getUserWorkouts(String userId) {
        return workoutRepository.findByUserIdOrderByWorkoutDateDesc(userId);
    }

    public List<Workout> getWorkoutsByDateRange(String userId, LocalDate startDate, LocalDate endDate) {
        return workoutRepository.findByUserIdAndWorkoutDateBetween(userId, startDate, endDate);
    }

    @Transactional
    public Workout updateWorkout(String id, String userId, Workout updatedWorkout) {
        Workout workout = workoutRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Workout not found"));
        if (!workout.getUserId().equals(userId)) {
            throw new ResourceNotFoundException("Workout not found");
        }

        if (updatedWorkout.getName() != null) workout.setName(updatedWorkout.getName());
        if (updatedWorkout.getWorkoutDate() != null) workout.setWorkoutDate(updatedWorkout.getWorkoutDate());
        if (updatedWorkout.getDurationMinutes() != null) workout.setDurationMinutes(updatedWorkout.getDurationMinutes());
        if (updatedWorkout.getNotes() != null) workout.setNotes(updatedWorkout.getNotes());
        if (updatedWorkout.getStatus() != null) workout.setStatus(updatedWorkout.getStatus());
        if (updatedWorkout.getCaloriesBurned() != null) workout.setCaloriesBurned(updatedWorkout.getCaloriesBurned());

        if (updatedWorkout.getExercises() != null) {
            workout.getExercises().clear();
            for (WorkoutExercise we : updatedWorkout.getExercises()) {
                we.setWorkout(workout);
                if (we.getSets() != null) {
                    for (ExerciseSet s : we.getSets()) {
                        s.setWorkoutExercise(we);
                    }
                }
                workout.getExercises().add(we);
            }
        }

        Workout saved = workoutRepository.save(workout);

        if (saved.getStatus() == Workout.WorkoutStatus.COMPLETED) {
            personalRecordService.checkAndUpdateRecords(saved);
        }

        return saved;
    }

    public void deleteWorkout(String id, String userId) {
        Workout workout = workoutRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Workout not found"));
        if (!workout.getUserId().equals(userId)) {
            throw new ResourceNotFoundException("Workout not found");
        }
        workoutRepository.deleteById(id);
    }
}
