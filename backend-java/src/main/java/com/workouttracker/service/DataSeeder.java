package com.workouttracker.service;

import com.workouttracker.model.Exercise;
import com.workouttracker.model.User;
import com.workouttracker.repository.ExerciseRepository;
import com.workouttracker.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.util.Arrays;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

@Component
@RequiredArgsConstructor
@Slf4j
public class DataSeeder implements CommandLineRunner {

    private final ExerciseRepository exerciseRepository;
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {
        seedAdminUser();
        seedExercises();
    }

    private void seedAdminUser() {
        if (userRepository.findByEmail("admin@workouttracker.com").isEmpty()) {
            Set<User.Role> roles = new HashSet<>();
            roles.add(User.Role.ADMIN);
            roles.add(User.Role.USER);

            User admin = User.builder()
                    .email("admin@workouttracker.com")
                    .password(passwordEncoder.encode("admin123"))
                    .firstName("Admin")
                    .lastName("User")
                    .roles(roles)
                    .subscriptionTier(User.SubscriptionTier.PREMIUM)
                    .subscriptionStatus(User.SubscriptionStatus.ACTIVE)
                    .enabled(true)
                    .emailVerified(true)
                    .build();
            userRepository.save(admin);
            log.info("Admin user seeded: admin@workouttracker.com / admin123");
        }

        if (userRepository.findByEmail("user@workouttracker.com").isEmpty()) {
            Set<User.Role> roles = new HashSet<>();
            roles.add(User.Role.USER);

            User demoUser = User.builder()
                    .email("user@workouttracker.com")
                    .password(passwordEncoder.encode("user123"))
                    .firstName("Demo")
                    .lastName("User")
                    .roles(roles)
                    .subscriptionTier(User.SubscriptionTier.FREE)
                    .subscriptionStatus(User.SubscriptionStatus.ACTIVE)
                    .enabled(true)
                    .emailVerified(true)
                    .build();
            userRepository.save(demoUser);
            log.info("Demo user seeded: user@workouttracker.com / user123");
        }
    }

    private void seedExercises() {
        if (exerciseRepository.count() > 0) return;

        List<Exercise> exercises = Arrays.asList(
            // STRENGTH - Chest
            Exercise.builder().name("Bench Press").description("Barbell bench press targeting chest muscles")
                    .category(Exercise.ExerciseCategory.STRENGTH).muscleGroups(Arrays.asList("Chest", "Triceps", "Shoulders"))
                    .difficulty(Exercise.DifficultyLevel.INTERMEDIATE).equipment(Exercise.EquipmentType.BARBELL).isCustom(false).build(),
            Exercise.builder().name("Incline Dumbbell Press").description("Incline press for upper chest development")
                    .category(Exercise.ExerciseCategory.STRENGTH).muscleGroups(Arrays.asList("Upper Chest", "Shoulders", "Triceps"))
                    .difficulty(Exercise.DifficultyLevel.INTERMEDIATE).equipment(Exercise.EquipmentType.DUMBBELLS).isCustom(false).build(),
            Exercise.builder().name("Push-ups").description("Bodyweight chest exercise")
                    .category(Exercise.ExerciseCategory.STRENGTH).muscleGroups(Arrays.asList("Chest", "Triceps", "Core"))
                    .difficulty(Exercise.DifficultyLevel.BEGINNER).equipment(Exercise.EquipmentType.NONE).isCustom(false).build(),
            Exercise.builder().name("Cable Fly").description("Cable crossover chest fly for isolation")
                    .category(Exercise.ExerciseCategory.STRENGTH).muscleGroups(Arrays.asList("Chest"))
                    .difficulty(Exercise.DifficultyLevel.INTERMEDIATE).equipment(Exercise.EquipmentType.CABLE).isCustom(false).build(),

            // STRENGTH - Back
            Exercise.builder().name("Deadlift").description("Full body compound lift focusing on posterior chain")
                    .category(Exercise.ExerciseCategory.STRENGTH).muscleGroups(Arrays.asList("Back", "Hamstrings", "Glutes", "Core"))
                    .difficulty(Exercise.DifficultyLevel.ADVANCED).equipment(Exercise.EquipmentType.BARBELL).isCustom(false).build(),
            Exercise.builder().name("Pull-ups").description("Bodyweight back exercise for lats")
                    .category(Exercise.ExerciseCategory.STRENGTH).muscleGroups(Arrays.asList("Back", "Biceps", "Core"))
                    .difficulty(Exercise.DifficultyLevel.INTERMEDIATE).equipment(Exercise.EquipmentType.NONE).isCustom(false).build(),
            Exercise.builder().name("Barbell Row").description("Bent-over row for mid-back thickness")
                    .category(Exercise.ExerciseCategory.STRENGTH).muscleGroups(Arrays.asList("Back", "Biceps", "Rear Delts"))
                    .difficulty(Exercise.DifficultyLevel.INTERMEDIATE).equipment(Exercise.EquipmentType.BARBELL).isCustom(false).build(),
            Exercise.builder().name("Lat Pulldown").description("Machine pulldown for lat width")
                    .category(Exercise.ExerciseCategory.STRENGTH).muscleGroups(Arrays.asList("Back", "Biceps"))
                    .difficulty(Exercise.DifficultyLevel.BEGINNER).equipment(Exercise.EquipmentType.MACHINE).isCustom(false).build(),

            // STRENGTH - Legs
            Exercise.builder().name("Barbell Squat").description("Compound leg exercise, king of exercises")
                    .category(Exercise.ExerciseCategory.STRENGTH).muscleGroups(Arrays.asList("Quadriceps", "Glutes", "Hamstrings", "Core"))
                    .difficulty(Exercise.DifficultyLevel.ADVANCED).equipment(Exercise.EquipmentType.BARBELL).isCustom(false).build(),
            Exercise.builder().name("Leg Press").description("Machine-based leg press for quad development")
                    .category(Exercise.ExerciseCategory.STRENGTH).muscleGroups(Arrays.asList("Quadriceps", "Glutes"))
                    .difficulty(Exercise.DifficultyLevel.BEGINNER).equipment(Exercise.EquipmentType.MACHINE).isCustom(false).build(),
            Exercise.builder().name("Romanian Deadlift").description("Hamstring-focused deadlift variation")
                    .category(Exercise.ExerciseCategory.STRENGTH).muscleGroups(Arrays.asList("Hamstrings", "Glutes", "Lower Back"))
                    .difficulty(Exercise.DifficultyLevel.INTERMEDIATE).equipment(Exercise.EquipmentType.BARBELL).isCustom(false).build(),
            Exercise.builder().name("Lunges").description("Unilateral leg exercise for balance and strength")
                    .category(Exercise.ExerciseCategory.STRENGTH).muscleGroups(Arrays.asList("Quadriceps", "Glutes", "Hamstrings"))
                    .difficulty(Exercise.DifficultyLevel.BEGINNER).equipment(Exercise.EquipmentType.DUMBBELLS).isCustom(false).build(),

            // STRENGTH - Shoulders
            Exercise.builder().name("Overhead Press").description("Standing barbell shoulder press")
                    .category(Exercise.ExerciseCategory.STRENGTH).muscleGroups(Arrays.asList("Shoulders", "Triceps", "Upper Chest"))
                    .difficulty(Exercise.DifficultyLevel.INTERMEDIATE).equipment(Exercise.EquipmentType.BARBELL).isCustom(false).build(),
            Exercise.builder().name("Lateral Raise").description("Isolation exercise for side delts")
                    .category(Exercise.ExerciseCategory.STRENGTH).muscleGroups(Arrays.asList("Shoulders"))
                    .difficulty(Exercise.DifficultyLevel.BEGINNER).equipment(Exercise.EquipmentType.DUMBBELLS).isCustom(false).build(),

            // STRENGTH - Arms
            Exercise.builder().name("Barbell Curl").description("Bicep curl with barbell")
                    .category(Exercise.ExerciseCategory.STRENGTH).muscleGroups(Arrays.asList("Biceps"))
                    .difficulty(Exercise.DifficultyLevel.BEGINNER).equipment(Exercise.EquipmentType.BARBELL).isCustom(false).build(),
            Exercise.builder().name("Tricep Pushdown").description("Cable tricep pushdown isolation")
                    .category(Exercise.ExerciseCategory.STRENGTH).muscleGroups(Arrays.asList("Triceps"))
                    .difficulty(Exercise.DifficultyLevel.BEGINNER).equipment(Exercise.EquipmentType.CABLE).isCustom(false).build(),

            // CARDIO
            Exercise.builder().name("Running").description("Outdoor or treadmill running")
                    .category(Exercise.ExerciseCategory.CARDIO).muscleGroups(Arrays.asList("Legs", "Core", "Cardiovascular"))
                    .difficulty(Exercise.DifficultyLevel.BEGINNER).equipment(Exercise.EquipmentType.NONE).isCustom(false).build(),
            Exercise.builder().name("Cycling").description("Stationary or outdoor cycling")
                    .category(Exercise.ExerciseCategory.CARDIO).muscleGroups(Arrays.asList("Legs", "Cardiovascular"))
                    .difficulty(Exercise.DifficultyLevel.BEGINNER).equipment(Exercise.EquipmentType.MACHINE).isCustom(false).build(),
            Exercise.builder().name("Jump Rope").description("High intensity cardio with jump rope")
                    .category(Exercise.ExerciseCategory.CARDIO).muscleGroups(Arrays.asList("Full Body", "Cardiovascular"))
                    .difficulty(Exercise.DifficultyLevel.INTERMEDIATE).equipment(Exercise.EquipmentType.OTHER).isCustom(false).build(),

            // FLEXIBILITY
            Exercise.builder().name("Yoga Flow").description("Full body yoga flow sequence")
                    .category(Exercise.ExerciseCategory.FLEXIBILITY).muscleGroups(Arrays.asList("Full Body"))
                    .difficulty(Exercise.DifficultyLevel.BEGINNER).equipment(Exercise.EquipmentType.NONE).isCustom(false).build(),

            // CORE
            Exercise.builder().name("Plank").description("Isometric core stability exercise")
                    .category(Exercise.ExerciseCategory.STRENGTH).muscleGroups(Arrays.asList("Core", "Abs", "Lower Back"))
                    .difficulty(Exercise.DifficultyLevel.BEGINNER).equipment(Exercise.EquipmentType.NONE).isCustom(false).build()
        );

        exerciseRepository.saveAll(exercises);
        log.info("Seeded {} default exercises", exercises.size());
    }
}
