package com.workouttracker.controller;

import com.workouttracker.dto.ApiResponse;
import com.workouttracker.dto.AuthResponse;
import com.workouttracker.model.User;
import com.workouttracker.repository.UserRepository;
import com.workouttracker.security.JwtUtil;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.client.RestTemplate;

import java.util.*;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/auth")
@RequiredArgsConstructor
@Slf4j
public class GoogleAuthController {

    private final UserRepository userRepository;
    private final JwtUtil jwtUtil;

    @PostMapping("/google/session")
    public ResponseEntity<ApiResponse<AuthResponse>> processGoogleSession(@RequestBody Map<String, String> body) {
        String sessionId = body.get("sessionId");
        if (sessionId == null || sessionId.isBlank()) {
            return ResponseEntity.badRequest().body(ApiResponse.error("Session ID is required"));
        }

        try {
            // Call Emergent auth session-data endpoint
            RestTemplate restTemplate = new RestTemplate();
            HttpHeaders headers = new HttpHeaders();
            headers.set("X-Session-ID", sessionId);
            HttpEntity<Void> entity = new HttpEntity<>(headers);

            ResponseEntity<Map> response = restTemplate.exchange(
                    "https://demobackend.emergentagent.com/auth/v1/env/oauth/session-data",
                    HttpMethod.GET, entity, Map.class);

            Map<String, Object> sessionData = response.getBody();
            if (sessionData == null) {
                return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(ApiResponse.error("Invalid session"));
            }

            String email = (String) sessionData.get("email");
            String name = (String) sessionData.get("name");
            String picture = (String) sessionData.get("picture");

            // Find or create user
            User user = userRepository.findByEmail(email).orElse(null);
            if (user == null) {
                String[] names = (name != null) ? name.split(" ", 2) : new String[]{"User", ""};
                Set<User.Role> roles = new HashSet<>();
                roles.add(User.Role.USER);

                user = User.builder()
                        .email(email)
                        .password("") // No password for OAuth users
                        .firstName(names[0])
                        .lastName(names.length > 1 ? names[1] : "")
                        .profileImageUrl(picture)
                        .roles(roles)
                        .subscriptionTier(User.SubscriptionTier.FREE)
                        .subscriptionStatus(User.SubscriptionStatus.ACTIVE)
                        .enabled(true)
                        .emailVerified(true)
                        .build();
                user = userRepository.save(user);
                log.info("New Google OAuth user created: {}", email);
            } else {
                // Update profile image if changed
                if (picture != null && !picture.equals(user.getProfileImageUrl())) {
                    user.setProfileImageUrl(picture);
                    user = userRepository.save(user);
                }
            }

            // Generate JWT
            Map<String, Object> claims = new HashMap<>();
            claims.put("roles", user.getRoles().stream().map(Enum::name).collect(Collectors.toList()));
            claims.put("userId", user.getId());
            String token = jwtUtil.generateToken(user.getEmail(), claims);

            AuthResponse authResponse = AuthResponse.builder()
                    .token(token)
                    .type("Bearer")
                    .id(user.getId())
                    .email(user.getEmail())
                    .firstName(user.getFirstName())
                    .lastName(user.getLastName())
                    .roles(user.getRoles().stream().map(Enum::name).collect(Collectors.toSet()))
                    .subscriptionTier(user.getSubscriptionTier().name())
                    .build();

            return ResponseEntity.ok(ApiResponse.success("Google login successful", authResponse));
        } catch (Exception e) {
            log.error("Google auth error: {}", e.getMessage());
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(ApiResponse.error("Authentication failed: " + e.getMessage()));
        }
    }
}
