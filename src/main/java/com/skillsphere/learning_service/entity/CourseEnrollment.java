package com.skillsphere.learning_service.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "course_enrollments")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class CourseEnrollment {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private Long employeeId; // Composed from Milestone-1 Employee ID

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "course_id", nullable = false)
    private Course course;

    private Integer progressPercentage; // e.g., 0 to 100%
    private String completionStatus; // PENDING, COMPLETED
    private LocalDateTime enrollmentDate;

    @PrePersist
    protected void onEnroll() {
        this.enrollmentDate = LocalDateTime.now();
        this.progressPercentage = 0;
        this.completionStatus = "PENDING";
    }
}
