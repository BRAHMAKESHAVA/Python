package com.college.academic.service;

import com.college.academic.entity.Course;
import com.college.academic.entity.Department;
import com.college.academic.repository.DepartmentRepository;

import com.college.academic.repository.SubjectRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class DepartmentService {

    private final DepartmentRepository departmentRepository;
    private final SubjectRepository subjectRepository;


    public DepartmentService(DepartmentRepository departmentRepository, SubjectRepository subjectRepository) {
        this.departmentRepository = departmentRepository;
        this.subjectRepository = subjectRepository;
    }

    // ✅ CREATE
    public Department saveDepartment(String name) {

        if (departmentRepository.existsByName(name)) {
            throw new RuntimeException("Department already exists");
        }

        Department department = new Department();
        department.setName(name);

        return departmentRepository.save(department);
    }

    // ✅ READ
    public List<Department> getAllDepartments() {
        return departmentRepository.findAll();
    }

    // ✅ UPDATE (only if present)
    public Department updateDepartment(Long id, String newName) {

        Department department = departmentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Department not found"));

        department.setName(newName);
        return departmentRepository.save(department);
    }

    // ✅ DELETE (only if present)
    public void deleteDepartment(Long id) {
        Department dept = departmentRepository.findById(id).orElseThrow();
        // Manually delete subjects for all courses in this department first
        for (Course course : dept.getCourses()) {
            subjectRepository.deleteByCourseId(course.getId());
        }

        if (!departmentRepository.existsById(id)) {
            throw new RuntimeException("Department not found");
        }

        departmentRepository.deleteById(id);
    }
}
