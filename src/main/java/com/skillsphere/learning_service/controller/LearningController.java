package com.skillsphere.learning_service.controller;

import com.skillsphere.learning_service.dto.CourseDTO;
import com.skillsphere.learning_service.dto.EnrollmentDTO;
import com.skillsphere.learning_service.dto.FeedbackDTO;
import com.skillsphere.learning_service.service.LearningServiceInterface;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/learning")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class LearningController {

    private final LearningServiceInterface learningService;

    @PostMapping("/courses")
    public ResponseEntity<CourseDTO> createCourse(@Valid @RequestBody CourseDTO courseDTO) {
        return new ResponseEntity<>(learningService.createCourse(courseDTO), HttpStatus.CREATED);
    }

    @GetMapping("/courses")
    public ResponseEntity<List<CourseDTO>> getAllCourses() {
        return ResponseEntity.ok(learningService.getAllCourses());
    }

    @PostMapping("/enroll")
    public ResponseEntity<EnrollmentDTO> enrollEmployee(@Valid @RequestBody EnrollmentDTO enrollmentDTO) {
        return new ResponseEntity<>(learningService.enrollEmployee(enrollmentDTO), HttpStatus.CREATED);
    }

    @PutMapping("/progress")
    public ResponseEntity<EnrollmentDTO> updateProgress(
            @RequestParam Long employeeId,
            @RequestParam Long courseId,
            @RequestParam Integer progress) {
        return ResponseEntity.ok(learningService.updateProgress(employeeId, courseId, progress));
    }

    @PostMapping("/feedback")
    public ResponseEntity<FeedbackDTO> submitFeedback(@Valid @RequestBody FeedbackDTO feedbackDTO) {
        return new ResponseEntity<>(learningService.submitFeedback(feedbackDTO), HttpStatus.CREATED);
    }
}
