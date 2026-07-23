package com.skillsphere.learning_service.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "course_assessments")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class CourseAssessment {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "course_id", nullable = false)
    private Course course;

    private String quizTitle;
    private Integer finalScore;
    private Boolean passed;
}
