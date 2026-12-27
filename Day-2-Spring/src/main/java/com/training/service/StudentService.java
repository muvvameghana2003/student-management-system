package com.training.service;

import java.util.List;
import com.training.model.Student;
import com.training.repository.StudentRepository;
import org.springframework.stereotype.Service;
@Service
public class StudentService {

    private final StudentRepository repository;

    public StudentService(StudentRepository repository) {
        this.repository = repository;
    }

    public void registerStudent(Student student) {

        if (student == null ||
            student.getId() <= 0 ||
            student.getFullName() == null ||
            student.getFullName().trim().isEmpty() ||
            student.getEmail() == null ||
            student.getEmail().trim().isEmpty() ||
            student.getCourse() == null ||
            student.getCourse().trim().isEmpty() ||
            student.getAge() <= 0) {

            throw new IllegalArgumentException(
                    "Invalid student details");
        }

        if (repository.findById(student.getId()) != null) {
            throw new IllegalArgumentException(
                    "Student ID already exists");
        }

        repository.save(student);
    }

    public List<Student> getAllStudents() {
        return repository.findAll();
    }

    public Student searchStudent(int id) {
        return repository.findById(id);
    }

    public boolean updateStudent(Student student) {

        if (student == null ||
            student.getId() <= 0 ||
            student.getFullName() == null ||
            student.getFullName().trim().isEmpty() ||
            student.getEmail() == null ||
            student.getEmail().trim().isEmpty() ||
            student.getCourse() == null ||
            student.getCourse().trim().isEmpty() ||
            student.getAge() <= 0) {

            throw new IllegalArgumentException(
                    "Invalid student details");
        }

        return repository.update(student);
    }

    public boolean deleteStudent(int id) {
        return repository.deleteById(id);
    }
}