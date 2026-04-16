package com.workouttracker.service;

import com.workouttracker.model.ExerciseSet;
import com.workouttracker.model.PersonalRecord;
import com.workouttracker.model.Workout;
import com.workouttracker.model.WorkoutExercise;
import com.workouttracker.repository.PersonalRecordRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class PersonalRecordService {
    
    private final PersonalRecordRepository personalRecordRepository;
    
    public List<PersonalRecord> getUserPersonalRecords(String userId) {
        return personalRecordRepository.findByUserId(userId);
    }
    
    public List<PersonalRecord> getPersonalRecordsByExercise(String userId, String exerciseId) {
        return personalRecordRepository.findByUserIdAndExerciseId(userId, exerciseId);
    }
    
    public void checkAndUpdateRecords(Workout workout) {
        String userId = workout.getUserId();
        
        for (WorkoutExercise workoutExercise : workout.getExercises()) {
            String exerciseId = workoutExercise.getExerciseId();
            String exerciseName = workoutExercise.getExerciseName();
            
            // Check max weight record
            checkMaxWeightRecord(userId, exerciseId, exerciseName, workoutExercise, workout.getWorkoutDate());
            
            // Check max reps record
            checkMaxRepsRecord(userId, exerciseId, exerciseName, workoutExercise, workout.getWorkoutDate());
            
            // Check max volume record (total weight * reps)
            checkMaxVolumeRecord(userId, exerciseId, exerciseName, workoutExercise, workout.getWorkoutDate());
        }
    }
    
    private void checkMaxWeightRecord(String userId, String exerciseId, String exerciseName, 
                                       WorkoutExercise workoutExercise, java.time.LocalDate workoutDate) {
        for (ExerciseSet set : workoutExercise.getSets()) {
            if (set.getWeight() != null && set.getWeight() > 0) {
                Optional<PersonalRecord> existingRecord = personalRecordRepository
                        .findByUserIdAndExerciseIdAndRecordType(userId, exerciseId, PersonalRecord.RecordType.MAX_WEIGHT);
                
                if (existingRecord.isEmpty() || set.getWeight() > existingRecord.get().getValue()) {
                    PersonalRecord record = PersonalRecord.builder()
                            .userId(userId)
                            .exerciseId(exerciseId)
                            .exerciseName(exerciseName)
                            .recordType(PersonalRecord.RecordType.MAX_WEIGHT)
                            .value(set.getWeight())
                            .reps(set.getReps())
                            .achievedDate(workoutDate)
                            .createdAt(LocalDateTime.now())
                            .build();
                    
                    if (existingRecord.isPresent()) {
                        record.setId(existingRecord.get().getId());
                    }
                    personalRecordRepository.save(record);
                }
            }
        }
    }
    
    private void checkMaxRepsRecord(String userId, String exerciseId, String exerciseName, 
                                     WorkoutExercise workoutExercise, java.time.LocalDate workoutDate) {
        for (ExerciseSet set : workoutExercise.getSets()) {
            if (set.getReps() != null && set.getReps() > 0) {
                Optional<PersonalRecord> existingRecord = personalRecordRepository
                        .findByUserIdAndExerciseIdAndRecordType(userId, exerciseId, PersonalRecord.RecordType.MAX_REPS);
                
                if (existingRecord.isEmpty() || set.getReps() > existingRecord.get().getReps()) {
                    PersonalRecord record = PersonalRecord.builder()
                            .userId(userId)
                            .exerciseId(exerciseId)
                            .exerciseName(exerciseName)
                            .recordType(PersonalRecord.RecordType.MAX_REPS)
                            .value(set.getWeight() != null ? set.getWeight() : 0.0)
                            .reps(set.getReps())
                            .achievedDate(workoutDate)
                            .createdAt(LocalDateTime.now())
                            .build();
                    
                    if (existingRecord.isPresent()) {
                        record.setId(existingRecord.get().getId());
                    }
                    personalRecordRepository.save(record);
                }
            }
        }
    }
    
    private void checkMaxVolumeRecord(String userId, String exerciseId, String exerciseName, 
                                       WorkoutExercise workoutExercise, java.time.LocalDate workoutDate) {
        double totalVolume = 0.0;
        
        for (ExerciseSet set : workoutExercise.getSets()) {
            if (set.getWeight() != null && set.getReps() != null) {
                totalVolume += set.getWeight() * set.getReps();
            }
        }
        
        if (totalVolume > 0) {
            Optional<PersonalRecord> existingRecord = personalRecordRepository
                    .findByUserIdAndExerciseIdAndRecordType(userId, exerciseId, PersonalRecord.RecordType.MAX_VOLUME);
            
            if (existingRecord.isEmpty() || totalVolume > existingRecord.get().getValue()) {
                PersonalRecord record = PersonalRecord.builder()
                        .userId(userId)
                        .exerciseId(exerciseId)
                        .exerciseName(exerciseName)
                        .recordType(PersonalRecord.RecordType.MAX_VOLUME)
                        .value(totalVolume)
                        .achievedDate(workoutDate)
                        .createdAt(LocalDateTime.now())
                        .build();
                
                if (existingRecord.isPresent()) {
                    record.setId(existingRecord.get().getId());
                }
                personalRecordRepository.save(record);
            }
        }
    }
}
