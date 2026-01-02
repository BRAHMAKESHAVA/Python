package com.college.academic.service;

import com.college.academic.entity.*;
import com.college.academic.repository.*;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class FacultyWorkloadService {

    private final FacultyWorkloadRepository workloadRepository;
    private final StaffRepository staffRepository;
    private final DepartmentRepository departmentRepository;
    private final CourseRepository courseRepository;
    private final SubjectRepository subjectRepository;

    public FacultyWorkloadService(
            FacultyWorkloadRepository workloadRepository,
            StaffRepository staffRepository,
            DepartmentRepository departmentRepository,
            CourseRepository courseRepository,
            SubjectRepository subjectRepository
    ) {
        this.workloadRepository = workloadRepository;
        this.staffRepository = staffRepository;
        this.departmentRepository = departmentRepository;
        this.courseRepository = courseRepository;
        this.subjectRepository = subjectRepository;
    }

    // ✅ CREATE
    public FacultyWorkload createWorkload(
            Long staffId,
            Long departmentId,
            Long courseId,
            Long subjectId,
            FacultyWorkload workload
    ) {
        Staff staff = staffRepository.findById(staffId)
                .orElseThrow(() -> new RuntimeException("Staff not found"));

        Department department = departmentRepository.findById(departmentId)
                .orElseThrow(() -> new RuntimeException("Department not found"));

        Course course = courseRepository.findById(courseId)
                .orElseThrow(() -> new RuntimeException("Course not found"));

        Subject subject = subjectRepository.findById(subjectId)
                .orElseThrow(() -> new RuntimeException("Subject not found"));

        workload.setStaff(staff);
        workload.setDepartment(department);
        workload.setCourse(course);
        workload.setSubject(subject);

        return workloadRepository.save(workload);
    }

    // ✅ READ ALL
    public List<FacultyWorkload> getAllWorkloads() {
        return workloadRepository.findAll();
    }

    // ✅ READ BY ID
    public FacultyWorkload getWorkloadById(Long id) {
        return workloadRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Workload not found"));
    }

    // ✅ UPDATE
    public FacultyWorkload updateWorkload(Long id, FacultyWorkload updatedWorkload) {
        FacultyWorkload existing = getWorkloadById(id);

        existing.setSemesterNumber(updatedWorkload.getSemesterNumber());

        return workloadRepository.save(existing);
    }

    // ✅ DELETE
    public void deleteWorkload(Long id) {
        FacultyWorkload existing = getWorkloadById(id);
        workloadRepository.delete(existing);
    }
}
