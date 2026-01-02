package com.college.academic.service;

import com.college.academic.entity.Staff;
import com.college.academic.repository.StaffRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class StaffService {

    private final StaffRepository staffRepository;

    public StaffService(StaffRepository staffRepository) {
        this.staffRepository = staffRepository;
    }

    // CREATE
    public Staff addStaff(Staff staff) {
        return staffRepository.save(staff);
    }

    // READ ALL
    public List<Staff> getAllStaff() {
        return staffRepository.findAll();
    }

    // READ BY ID
    public Optional<Staff> getStaffById(Long id) {
        return staffRepository.findById(id);
    }

    // UPDATE
    public Staff updateStaff(Long id, Staff staffDetails) {
        return staffRepository.findById(id)
                .map(existingStaff -> {
                    existingStaff.setName(staffDetails.getName());
                    existingStaff.setEmail(staffDetails.getEmail());
                    existingStaff.setDesignation(staffDetails.getDesignation());
                    return staffRepository.save(existingStaff);
                }).orElseThrow(() -> new RuntimeException("Staff not found with id " + id));
    }

    // DELETE
    public void deleteStaff(Long id) {
        if (!staffRepository.existsById(id)) {
            throw new RuntimeException("Staff not found with id " + id);
        }
        staffRepository.deleteById(id);
    }
}
