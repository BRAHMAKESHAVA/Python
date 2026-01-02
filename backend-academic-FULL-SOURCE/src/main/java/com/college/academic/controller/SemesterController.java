//package com.college.academic.controller;
//
//import com.college.academic.entity.Semester;
//import com.college.academic.service.SemesterService;
//import org.springframework.web.bind.annotation.*;
//
//import java.util.List;
//
//@RestController
//@RequestMapping("/api/semesters")
//public class SemesterController {
//
//    private final SemesterService semesterService;
//
//    public SemesterController(SemesterService semesterService) {
//        this.semesterService = semesterService;
//    }
//
//    // POST /api/semesters/{courseId}
//    @PostMapping("/{courseId}")
//    public Semester createSemester(
//            @PathVariable Long courseId,
//            @RequestBody Semester semester
//    ) {
//        return semesterService.createSemester(courseId, semester);
//    }
//
//    // ✅ GET /api/semesters
//    @GetMapping
//    public List<Semester> getSemesters() {
//        return semesterService.getAllSemesters();
//    }
//}
