package com.skillsphere.learning_service.service;

import com.skillsphere.learning_service.dto.CourseDTO;
import com.skillsphere.learning_service.dto.EnrollmentDTO;
import com.skillsphere.learning_service.dto.FeedbackDTO;
import java.util.List;

public interface LearningServiceInterface {
    CourseDTO createCourse(CourseDTO courseDTO);
    List<CourseDTO> getAllCourses();
    EnrollmentDTO enrollEmployee(EnrollmentDTO enrollmentDTO);
    EnrollmentDTO updateProgress(Long employeeId, Long courseId, Integer progress);
    FeedbackDTO submitFeedback(FeedbackDTO feedbackDTO);
}
