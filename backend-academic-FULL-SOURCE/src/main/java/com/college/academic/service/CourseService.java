package com.college.academic.service;

import com.college.academic.entity.Course;
import com.college.academic.entity.Department;
import com.college.academic.repository.CourseRepository;
import com.college.academic.repository.DepartmentRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional
public class CourseService {

    private final CourseRepository courseRepository;
    private final DepartmentRepository departmentRepository;

    public CourseService(CourseRepository courseRepository,
                         DepartmentRepository departmentRepository) {
        this.courseRepository = courseRepository;
        this.departmentRepository = departmentRepository;
    }

    // ✅ CREATE COURSE
    public Course createCourse(Long departmentId, Course request) {

        Department department = departmentRepository.findById(departmentId)
                .orElseThrow(() -> new RuntimeException("Department not found"));

        Course course = new Course();
        course.setName(request.getName());
        course.setDurationYears(request.getDurationYears());
        course.setTotalSemesters(request.getTotalSemesters());
        course.setDepartment(department);

        return courseRepository.save(course);
    }

    // ✅ READ ALL COURSES
    public List<Course> getAllCourses() {
        return courseRepository.findAll();
    }

    // ✅ PARTIAL UPDATE COURSE
    public Course updateCourse(Long courseId, Course request) {

        Course course = courseRepository.findById(courseId)
                .orElseThrow(() -> new RuntimeException("Course not found"));

        // Update only fields that are NOT NULL
        if (request.getName() != null && !request.getName().isBlank()) {
            course.setName(request.getName());
        }

        if (request.getDurationYears() != null) {
            course.setDurationYears(request.getDurationYears());
        }

        if (request.getTotalSemesters() != null) {
            course.setTotalSemesters(request.getTotalSemesters());
        }

        if (request.getDepartment() != null &&
                request.getDepartment().getId() != null) {

            Department department = departmentRepository.findById(
                    request.getDepartment().getId()
            ).orElseThrow(() -> new RuntimeException("Department not found"));

            course.setDepartment(department);
        }

        return courseRepository.save(course);
    }


    // ✅ DELETE COURSE (only if present)
    public void deleteCourse(Long courseId) {

        if (!courseRepository.existsById(courseId)) {
            throw new RuntimeException("Course not found");
        }

        courseRepository.deleteById(courseId);
    }
}
