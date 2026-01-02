package com.college.academic.controller;

import com.college.academic.entity.Subject;
import com.college.academic.service.SubjectService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/subjects")
@CrossOrigin
public class SubjectController {

    private final SubjectService subjectService;

    public SubjectController(SubjectService subjectService) {
        this.subjectService = subjectService;
    }

    // ✅ CREATE SUBJECT
    // POST /api/subjects/{courseId}
    @PostMapping("/{courseId}")
    public Subject createSubject(
            @PathVariable Long courseId,
            @RequestBody Subject subject
    ) {
        return subjectService.createSubject(courseId, subject);
    }

    // ✅ READ ALL SUBJECTS
    // GET /api/subjects
    @GetMapping
    public List<Subject> getAllSubjects() {
        return subjectService.getAllSubjects();
    }

    // ✅ PARTIAL UPDATE SUBJECT
    // PATCH /api/subjects/{subjectId}
    @PatchMapping("/{subjectId}")
    public Subject updateSubject(
            @PathVariable Long subjectId,
            @RequestBody Subject subject
    ) {
        return subjectService.updateSubject(subjectId, subject);
    }

    // ✅ DELETE SUBJECT
    // DELETE /api/subjects/{subjectId}
    @DeleteMapping("/{subjectId}")
    public String deleteSubject(@PathVariable Long subjectId) {
        subjectService.deleteSubject(subjectId);
        return "Subject deleted successfully";
    }

    // ✅ GET SUBJECTS BY COURSE & SEMESTER
// GET /api/subjects/course/{courseId}/semester/{semesterNumber}
    @GetMapping("/course/{courseId}/semester/{semesterNumber}")
    public List<Subject> getSubjectsByCourseAndSemester(
            @PathVariable Long courseId,
            @PathVariable Integer semesterNumber
    ) {
        return subjectService.getSubjectsByCourseAndSemester(courseId, semesterNumber);
    }

}
