package com.skillsphere.learning_service.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.*;

@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class CourseDTO {
    private Long id;

    @NotBlank(message = "Course title is required")
    private String title;

    private String description;

    @NotBlank(message = "Course duration is required")
    private String duration;

    private String instructor;
}
