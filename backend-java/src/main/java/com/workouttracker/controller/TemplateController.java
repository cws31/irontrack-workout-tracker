package com.workouttracker.controller;

import com.workouttracker.dto.ApiResponse;
import com.workouttracker.model.WorkoutTemplate;
import com.workouttracker.security.UserPrincipal;
import com.workouttracker.service.TemplateService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/templates")
@RequiredArgsConstructor
public class TemplateController {

    private final TemplateService templateService;

    @GetMapping
    public ResponseEntity<ApiResponse<List<WorkoutTemplate>>> getUserTemplates(
            @AuthenticationPrincipal UserPrincipal userPrincipal) {
        String userId = userPrincipal.getUser().getId();
        return ResponseEntity.ok(ApiResponse.success(templateService.getUserTemplates(userId)));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<WorkoutTemplate>> getTemplate(
            @PathVariable String id,
            @AuthenticationPrincipal UserPrincipal userPrincipal) {
        String userId = userPrincipal.getUser().getId();
        return ResponseEntity.ok(ApiResponse.success(templateService.getTemplateById(id, userId)));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<WorkoutTemplate>> createTemplate(
            @RequestBody WorkoutTemplate template,
            @AuthenticationPrincipal UserPrincipal userPrincipal) {
        String userId = userPrincipal.getUser().getId();
        WorkoutTemplate created = templateService.createTemplate(template, userId);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.success("Template created", created));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<WorkoutTemplate>> updateTemplate(
            @PathVariable String id,
            @RequestBody WorkoutTemplate template,
            @AuthenticationPrincipal UserPrincipal userPrincipal) {
        String userId = userPrincipal.getUser().getId();
        return ResponseEntity.ok(ApiResponse.success("Template updated", templateService.updateTemplate(id, userId, template)));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteTemplate(
            @PathVariable String id,
            @AuthenticationPrincipal UserPrincipal userPrincipal) {
        String userId = userPrincipal.getUser().getId();
        templateService.deleteTemplate(id, userId);
        return ResponseEntity.ok(ApiResponse.success("Template deleted", null));
    }

    @PostMapping("/{id}/use")
    public ResponseEntity<ApiResponse<Void>> useTemplate(@PathVariable String id) {
        templateService.incrementUseCount(id);
        return ResponseEntity.ok(ApiResponse.success("Template use count incremented", null));
    }
}
