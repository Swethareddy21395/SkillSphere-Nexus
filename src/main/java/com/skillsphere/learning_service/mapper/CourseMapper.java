package com.skillsphere.learning_service.mapper;

import com.skillsphere.learning_service.dto.CourseDTO;
import com.skillsphere.learning_service.entity.Course;
import org.springframework.stereotype.Component;

@Component
public class CourseMapper {
    public CourseDTO toDTO(Course course) {
        if (course == null) return null;
        return CourseDTO.builder()
                .id(course.getId())
                .title(course.getTitle())
                .description(course.getDescription())
                .duration(course.getDuration())
                .instructor(course.getInstructor())
                .build();
    }

    public Course toEntity(CourseDTO dto) {
        if (dto == null) return null;
        return Course.builder()
                .id(dto.getId())
                .title(dto.getTitle())
                .description(dto.getDescription())
                .duration(dto.getDuration())
                .instructor(dto.getInstructor())
                .build();
    }
}
