package com.skillsphere.learning_service.repository;

import com.skillsphere.learning_service.entity.CourseEnrollment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface EnrollmentRepository extends JpaRepository<CourseEnrollment, Long> {
    List<CourseEnrollment> findByEmployeeId(Long employeeId);
    Optional<CourseEnrollment> findByEmployeeIdAndCourseId(Long employeeId, Long courseId);
}
