package com.college.academic.controller;

import com.college.academic.entity.FacultyWorkload;
import com.college.academic.service.FacultyWorkloadService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/faculty-workloads")
@CrossOrigin
public class FacultyWorkloadController {

    private final FacultyWorkloadService workloadService;

    public FacultyWorkloadController(FacultyWorkloadService workloadService) {
        this.workloadService = workloadService;
    }

    // ✅ CREATE
    // POST /api/faculty-workloads?staffId=1&departmentId=1&courseId=1&subjectId=1
    @PostMapping
    public FacultyWorkload createWorkload(
            @RequestParam Long staffId,
            @RequestParam Long departmentId,
            @RequestParam Long courseId,
            @RequestParam Long subjectId,
            @RequestBody FacultyWorkload workload
    ) {
        return workloadService.createWorkload(
                staffId, departmentId, courseId, subjectId, workload
        );
    }

    // ✅ READ ALL
    // GET /api/faculty-workloads
    @GetMapping
    public List<FacultyWorkload> getAllWorkloads() {
        return workloadService.getAllWorkloads();
    }

    // ✅ READ BY ID
    // GET /api/faculty-workloads/{id}
    @GetMapping("/{id}")
    public FacultyWorkload getWorkloadById(@PathVariable Long id) {
        return workloadService.getWorkloadById(id);
    }

    // ✅ UPDATE
    // PATCH /api/faculty-workloads/{id}
    @PatchMapping("/{id}")
    public FacultyWorkload updateWorkload(
            @PathVariable Long id,
            @RequestBody FacultyWorkload workload
    ) {
        return workloadService.updateWorkload(id, workload);
    }

    // ✅ DELETE
    // DELETE /api/faculty-workloads/{id}
    @DeleteMapping("/{id}")
    public String deleteWorkload(@PathVariable Long id) {
        workloadService.deleteWorkload(id);
        return "Faculty workload deleted successfully";
    }
}
