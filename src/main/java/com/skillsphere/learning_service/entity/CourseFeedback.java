package com.skillsphere.learning_service.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "course_feedback")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class CourseFeedback {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long employeeId;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "course_id", nullable = false)
    private Course course;

    private Integer rating; // 1 to 5 Stars
    private String comments;
}
