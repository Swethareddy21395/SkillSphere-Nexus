package com.skillsphere.learning_service.service.impl;

import com.skillsphere.learning_service.dto.CourseDTO;
import com.skillsphere.learning_service.dto.EnrollmentDTO;
import com.skillsphere.learning_service.dto.FeedbackDTO;
import com.skillsphere.learning_service.entity.Course;
import com.skillsphere.learning_service.entity.CourseEnrollment;
import com.skillsphere.learning_service.entity.CourseFeedback;
import com.skillsphere.learning_service.mapper.CourseMapper;
import com.skillsphere.learning_service.mapper.EnrollmentMapper;
import com.skillsphere.learning_service.repository.CourseRepository;
import com.skillsphere.learning_service.repository.EnrollmentRepository;
import com.skillsphere.learning_service.repository.FeedbackRepository;
import com.skillsphere.learning_service.service.LearningServiceInterface;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class LearningServiceImpl implements LearningServiceInterface {

    private final CourseRepository courseRepository;
    private final EnrollmentRepository enrollmentRepository;
    private final FeedbackRepository feedbackRepository;
    private final CourseMapper courseMapper;
    private final EnrollmentMapper enrollmentMapper;

    @Override
    @Transactional
    public CourseDTO createCourse(CourseDTO courseDTO) {
        if (courseRepository.findByTitleIgnoreCase(courseDTO.getTitle()).isPresent()) {
            throw new RuntimeException("Course with this title already exists!");
        }
        Course course = courseMapper.toEntity(courseDTO);
        Course saved = courseRepository.save(course);
        return courseMapper.toDTO(saved);
    }

    @Override
    public List<CourseDTO> getAllCourses() {
        return courseRepository.findAll().stream()
                .map(courseMapper::toDTO)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional
    public EnrollmentDTO enrollEmployee(EnrollmentDTO dto) {
        Course course = courseRepository.findById(dto.getCourseId())
                .orElseThrow(() -> new RuntimeException("Course not found"));

        if (enrollmentRepository.findByEmployeeIdAndCourseId(dto.getEmployeeId(), dto.getCourseId()).isPresent()) {
            throw new RuntimeException("Employee is already enrolled in this course!");
        }

        CourseEnrollment enrollment = CourseEnrollment.builder()
                .employeeId(dto.getEmployeeId())
                .course(course)
                .build();

        CourseEnrollment saved = enrollmentRepository.save(enrollment);
        return enrollmentMapper.toDTO(saved);
    }

    @Override
    @Transactional
    public EnrollmentDTO updateProgress(Long employeeId, Long courseId, Integer progress) {
        CourseEnrollment enrollment = enrollmentRepository.findByEmployeeIdAndCourseId(employeeId, courseId)
                .orElseThrow(() -> new RuntimeException("Enrollment record not found"));

        enrollment.setProgressPercentage(progress);
        if (progress >= 100) {
            enrollment.setCompletionStatus("COMPLETED");
        }

        CourseEnrollment saved = enrollmentRepository.save(enrollment);
        return enrollmentMapper.toDTO(saved);
    }

    @Override
    @Transactional
    public FeedbackDTO submitFeedback(FeedbackDTO dto) {
        Course course = courseRepository.findById(dto.getCourseId())
                .orElseThrow(() -> new RuntimeException("Course not found"));

        CourseFeedback feedback = CourseFeedback.builder()
                .employeeId(dto.getEmployeeId())
                .course(course)
                .rating(dto.getRating())
                .comments(dto.getComments())
                .build();

        feedbackRepository.save(feedback);
        dto.setId(feedback.getId());
        return dto;
    }
}
