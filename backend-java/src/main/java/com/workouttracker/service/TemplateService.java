package com.workouttracker.service;

import com.workouttracker.exception.ResourceNotFoundException;
import com.workouttracker.model.TemplateExercise;
import com.workouttracker.model.WorkoutTemplate;
import com.workouttracker.repository.WorkoutTemplateRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class TemplateService {

    private final WorkoutTemplateRepository templateRepository;

    public List<WorkoutTemplate> getUserTemplates(String userId) {
        return templateRepository.findByUserIdOrderByUseCountDesc(userId);
    }

    public WorkoutTemplate getTemplateById(String id, String userId) {
        WorkoutTemplate t = templateRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Template not found"));
        if (!t.getUserId().equals(userId)) throw new ResourceNotFoundException("Template not found");
        return t;
    }

    @Transactional
    public WorkoutTemplate createTemplate(WorkoutTemplate template, String userId) {
        template.setUserId(userId);
        if (template.getExercises() != null) {
            for (TemplateExercise te : template.getExercises()) {
                te.setTemplate(template);
            }
        }
        return templateRepository.save(template);
    }

    @Transactional
    public WorkoutTemplate updateTemplate(String id, String userId, WorkoutTemplate updated) {
        WorkoutTemplate t = templateRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Template not found"));
        if (!t.getUserId().equals(userId)) throw new ResourceNotFoundException("Template not found");

        if (updated.getName() != null) t.setName(updated.getName());
        if (updated.getDescription() != null) t.setDescription(updated.getDescription());
        if (updated.getEstimatedDuration() != null) t.setEstimatedDuration(updated.getEstimatedDuration());

        if (updated.getExercises() != null) {
            t.getExercises().clear();
            for (TemplateExercise te : updated.getExercises()) {
                te.setTemplate(t);
                t.getExercises().add(te);
            }
        }

        return templateRepository.save(t);
    }

    @Transactional
    public void incrementUseCount(String id) {
        templateRepository.findById(id).ifPresent(t -> {
            t.setUseCount(t.getUseCount() + 1);
            templateRepository.save(t);
        });
    }

    public void deleteTemplate(String id, String userId) {
        WorkoutTemplate t = templateRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Template not found"));
        if (!t.getUserId().equals(userId)) throw new ResourceNotFoundException("Template not found");
        templateRepository.deleteById(id);
    }
}
