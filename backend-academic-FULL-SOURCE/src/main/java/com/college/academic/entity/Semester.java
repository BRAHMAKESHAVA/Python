//package com.college.academic.entity;
//
//import com.fasterxml.jackson.annotation.JsonIgnore;
//import jakarta.persistence.*;
//
//import java.util.ArrayList;
//import java.util.List;
//
//@Entity
//@Table(name = "semester")
//public class Semester {
//
//    @Id
//    @GeneratedValue(strategy = GenerationType.IDENTITY)
//    private Long id;
//
//    @Column(name = "semester_number", nullable = false)
//    private Integer semesterNumber;
//
//    // Many semesters belong to one course
//    // Ignored to avoid Hibernate Lazy Proxy serialization issue
//    @ManyToOne(fetch = FetchType.LAZY)
//    @JoinColumn(name = "course_id", nullable = false)
//    @JsonIgnore
//    private Course course;
//
//    // One semester has many subjects
//    // Ignored to avoid circular reference (Semester -> Subject -> Semester)
//    @OneToMany(mappedBy = "semester", cascade = CascadeType.ALL, orphanRemoval = true)
//    @JsonIgnore
//    private List<Subject> subjects = new ArrayList<>();
//
//    // ---------- Constructors ----------
//    public Semester() {
//    }
//
//    // ---------- Getters ----------
//    public Long getId() {
//        return id;
//    }
//
//    public Integer getSemesterNumber() {
//        return semesterNumber;
//    }
//
//    public Course getCourse() {
//        return course;
//    }
//
//    public List<Subject> getSubjects() {
//        return subjects;
//    }
//
//    // ---------- Setters ----------
//    public void setId(Long id) {
//        this.id = id;
//    }
//
//    public void setSemesterNumber(Integer semesterNumber) {
//        this.semesterNumber = semesterNumber;
//    }
//
//    public void setCourse(Course course) {
//        this.course = course;
//    }
//
//    public void setSubjects(List<Subject> subjects) {
//        this.subjects = subjects;
//    }
//}
