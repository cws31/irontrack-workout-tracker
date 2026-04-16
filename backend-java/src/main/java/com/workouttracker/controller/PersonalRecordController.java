package com.workouttracker.controller;

import com.workouttracker.dto.ApiResponse;
import com.workouttracker.model.PersonalRecord;
import com.workouttracker.security.UserPrincipal;
import com.workouttracker.service.PersonalRecordService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/personal-records")
@RequiredArgsConstructor
public class PersonalRecordController {
    
    private final PersonalRecordService personalRecordService;
    
    @GetMapping
    public ResponseEntity<ApiResponse<List<PersonalRecord>>> getUserPersonalRecords(
            @AuthenticationPrincipal UserPrincipal userPrincipal) {
        String userId = userPrincipal.getUser().getId();
        List<PersonalRecord> records = personalRecordService.getUserPersonalRecords(userId);
        return ResponseEntity.ok(ApiResponse.success(records));
    }
    
    @GetMapping("/exercise/{exerciseId}")
    public ResponseEntity<ApiResponse<List<PersonalRecord>>> getPersonalRecordsByExercise(
            @PathVariable String exerciseId,
            @AuthenticationPrincipal UserPrincipal userPrincipal) {
        String userId = userPrincipal.getUser().getId();
        List<PersonalRecord> records = personalRecordService.getPersonalRecordsByExercise(userId, exerciseId);
        return ResponseEntity.ok(ApiResponse.success(records));
    }
}
