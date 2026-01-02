//package com.college.academic.service;
//
//import com.college.academic.entity.Course;
//import com.college.academic.entity.Semester;
//import com.college.academic.repository.CourseRepository;
//import com.college.academic.repository.SemesterRepository;
//import org.springframework.stereotype.Service;
//import org.springframework.transaction.annotation.Transactional;
//
//import java.util.List;
//
//@Service
//@Transactional
//public class SemesterService {
//
//    private final SemesterRepository semesterRepository;
//    private final CourseRepository courseRepository;
//
//    public SemesterService(SemesterRepository semesterRepository,
//                           CourseRepository courseRepository) {
//        this.semesterRepository = semesterRepository;
//        this.courseRepository = courseRepository;
//    }
//
//    public Semester createSemester(Long courseId, Semester request) {
//
//        Course course = courseRepository.findById(courseId)
//                .orElseThrow(() -> new RuntimeException("Course not found"));
//
//        Semester semester = new Semester();
//        semester.setSemesterNumber(request.getSemesterNumber());
//        semester.setCourse(course); // 🔥 CRITICAL
//
//        return semesterRepository.save(semester);
//    }
//
//    public List<Semester> getAllSemesters() {
//        return semesterRepository.findAll();
//    }
//}
