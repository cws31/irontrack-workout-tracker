package com.workouttracker.model;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Document(collection = "personal_records")
public class PersonalRecord {
    @Id
    private String id;
    
    private String userId;
    
    private String exerciseId;
    
    private String exerciseName;
    
    private RecordType recordType;
    
    private Double value; // weight in kg or distance in km or time in seconds
    
    private Integer reps; // for weight-based records
    
    private LocalDate achievedDate;
    
    private String notes;
    
    @CreatedDate
    private LocalDateTime createdAt;
    
    public enum RecordType {
        MAX_WEIGHT, MAX_REPS, MAX_DISTANCE, BEST_TIME, MAX_VOLUME
    }
}
