package com.college.academic.service;

import com.college.academic.entity.Course;
import com.college.academic.entity.Subject;
import com.college.academic.repository.CourseRepository;
import com.college.academic.repository.SubjectRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional
public class SubjectService {

    private final SubjectRepository subjectRepository;
    private final CourseRepository courseRepository;

    public SubjectService(SubjectRepository subjectRepository,
                          CourseRepository courseRepository) {
        this.subjectRepository = subjectRepository;
        this.courseRepository = courseRepository;
    }

    // ✅ CREATE SUBJECT
    public Subject createSubject(Long courseId, Subject request) {

        Course course = courseRepository.findById(courseId)
                .orElseThrow(() -> new RuntimeException("Course not found"));

        Subject subject = new Subject();
        subject.setName(request.getName());
        subject.setSemesterNumber(request.getSemesterNumber());
        subject.setCourse(course);

        return subjectRepository.save(subject);
    }

    // ✅ READ ALL SUBJECTS
    public List<Subject> getAllSubjects() {
        return subjectRepository.findAll();
    }

    // ✅ PARTIAL UPDATE SUBJECT (ONLY UPDATED FIELDS)
    public Subject updateSubject(Long subjectId, Subject request) {

        Subject subject = subjectRepository.findById(subjectId)
                .orElseThrow(() -> new RuntimeException("Subject not found"));

        // Update only non-null fields
        if (request.getName() != null && !request.getName().isBlank()) {
            subject.setName(request.getName());
        }

        if (request.getSemesterNumber() != null) {
            subject.setSemesterNumber(request.getSemesterNumber());
        }

        // Optional: change course
        if (request.getCourse() != null &&
                request.getCourse().getId() != null) {

            Course course = courseRepository.findById(
                    request.getCourse().getId()
            ).orElseThrow(() -> new RuntimeException("Course not found"));

            subject.setCourse(course);
        }

        return subjectRepository.save(subject);
    }

    // ✅ DELETE SUBJECT (ONLY IF PRESENT)
    public void deleteSubject(Long subjectId) {

        if (!subjectRepository.existsById(subjectId)) {
            throw new RuntimeException("Subject not found");
        }

        subjectRepository.deleteById(subjectId);
    }


    // ✅ FETCH BY COURSE + SEMESTER
    public List<Subject> getSubjectsByCourseAndSemester(Long courseId, Integer semesterNumber) {
        return subjectRepository.findByCourseIdAndSemesterNumber(courseId, semesterNumber);
    }
}
