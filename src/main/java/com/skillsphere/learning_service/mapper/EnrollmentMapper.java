package com.skillsphere.learning_service.mapper;

import com.skillsphere.learning_service.dto.EnrollmentDTO;
import com.skillsphere.learning_service.entity.CourseEnrollment;
import org.springframework.stereotype.Component;

@Component
public class EnrollmentMapper {
    public EnrollmentDTO toDTO(CourseEnrollment enrollment) {
        if (enrollment == null) return null;
        return EnrollmentDTO.builder()
                .id(enrollment.getId())
                .employeeId(enrollment.getEmployeeId())
                .courseId(enrollment.getCourse().getId())
                .progressPercentage(enrollment.getProgressPercentage())
                .completionStatus(enrollment.getCompletionStatus())
                .enrollmentDate(enrollment.getEnrollmentDate())
                .build();
    }
}
