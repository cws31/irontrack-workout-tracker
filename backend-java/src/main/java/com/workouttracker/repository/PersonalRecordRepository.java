package com.workouttracker.repository;

import com.workouttracker.model.PersonalRecord;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface PersonalRecordRepository extends JpaRepository<PersonalRecord, String> {
    List<PersonalRecord> findByUserId(String userId);
    List<PersonalRecord> findByUserIdAndExerciseId(String userId, String exerciseId);
    Optional<PersonalRecord> findByUserIdAndExerciseIdAndRecordType(
        String userId, String exerciseId, PersonalRecord.RecordType recordType);
}
