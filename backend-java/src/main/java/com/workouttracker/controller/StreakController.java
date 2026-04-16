package com.workouttracker.controller;

import com.workouttracker.dto.ApiResponse;
import com.workouttracker.model.UserBadge;
import com.workouttracker.model.UserStreak;
import com.workouttracker.security.UserPrincipal;
import com.workouttracker.service.StreakService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/streaks")
@RequiredArgsConstructor
public class StreakController {

    private final StreakService streakService;

    @GetMapping
    public ResponseEntity<ApiResponse<Map<String, Object>>> getStreakData(
            @AuthenticationPrincipal UserPrincipal userPrincipal) {
        String userId = userPrincipal.getUser().getId();
        UserStreak streak = streakService.getStreak(userId);
        List<UserBadge> badges = streakService.getBadges(userId);

        Map<String, Object> data = new HashMap<>();
        data.put("streak", streak);
        data.put("badges", badges);
        return ResponseEntity.ok(ApiResponse.success(data));
    }

    @GetMapping("/badges")
    public ResponseEntity<ApiResponse<List<UserBadge>>> getBadges(
            @AuthenticationPrincipal UserPrincipal userPrincipal) {
        String userId = userPrincipal.getUser().getId();
        return ResponseEntity.ok(ApiResponse.success(streakService.getBadges(userId)));
    }
}
