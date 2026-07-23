package com.skillsphere.learning_service.dto;

import jakarta.validation.constraints.NotNull;
import lombok.*;
import java.time.LocalDateTime;

@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class EnrollmentDTO {
    private Long id;

    @NotNull(message = "Employee ID cannot be null")
    private Long employeeId;

    @NotNull(message = "Course ID cannot be null")
    private Long courseId;

    private Integer progressPercentage;
    private String completionStatus;
    private LocalDateTime enrollmentDate;
}
