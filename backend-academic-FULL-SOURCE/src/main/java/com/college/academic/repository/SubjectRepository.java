package com.college.academic.repository;

import com.college.academic.entity.Subject;
import jakarta.transaction.Transactional;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;

import java.util.List;

public interface SubjectRepository extends JpaRepository<Subject, Long> {
    @Modifying
    @Transactional
        // This is the most critical part for custom delete queries
    void deleteByCourseId(Long courseId);
    // Fetch subjects by courseId and semesterNumber
    List<Subject> findByCourseIdAndSemesterNumber(Long courseId, Integer semesterNumber);

}
