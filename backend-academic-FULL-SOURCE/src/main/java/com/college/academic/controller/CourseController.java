package com.college.academic.controller;

import com.college.academic.entity.Course;
import com.college.academic.service.CourseService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/courses")
@CrossOrigin
public class CourseController {

    private final CourseService courseService;

    public CourseController(CourseService courseService) {
        this.courseService = courseService;
    }

    // ✅ CREATE COURSE
    // POST /api/courses/{departmentId}
    @PostMapping("/{departmentId}")
    public Course createCourse(
            @PathVariable Long departmentId,
            @RequestBody Course course
    ) {
        return courseService.createCourse(departmentId, course);
    }

    // ✅ READ ALL COURSES
    // GET /api/courses
    @GetMapping
    public List<Course> getAllCourses() {
        return courseService.getAllCourses();
    }

    // ✅ PARTIAL UPDATE COURSE (ONLY UPDATED FIELDS)
    // PATCH /api/courses/{courseId}
    @PutMapping("/{courseId}")
    public Course updateCourse(
            @PathVariable Long courseId,
            @RequestBody Course course
    ) {
        return courseService.updateCourse(courseId, course);
    }

    // ✅ DELETE COURSE
    // DELETE /api/courses/{courseId}
    @DeleteMapping("/{courseId}")
    public String deleteCourse(@PathVariable Long courseId) {
        courseService.deleteCourse(courseId);
        return "Course deleted successfully";
    }
}
