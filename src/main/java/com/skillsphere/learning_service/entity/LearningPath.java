package com.skillsphere.learning_service.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "learning_paths")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class LearningPath {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String pathName; // e.g., Java Full Stack Framework

    private String targetRole; // e.g., Tech Lead
    private Double completionRate; // Average progress of paths
}
