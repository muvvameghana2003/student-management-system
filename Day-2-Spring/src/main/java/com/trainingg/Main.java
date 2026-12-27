package com.trainingg;
//package com.training;

import org.springframework.context.annotation.AnnotationConfigApplicationContext;

import com.training.config.AppConfig;
import com.training.model.Student;
import com.training.service.StudentService;

public class Main {

    public static void main(String[] args) {

        AnnotationConfigApplicationContext context =
                new AnnotationConfigApplicationContext(AppConfig.class);

        StudentService service = context.getBean(StudentService.class);

        // Register students
        service.registerStudent(
                new Student(101, "Rahul", "rahul@gmail.com", "Java", 22));

        service.registerStudent(
                new Student(102, "Priya", "priya@gmail.com", "Angular", 21));

        service.registerStudent(
                new Student(103, "Kiran", "kiran@gmail.com", "Python", 23));

        // Display all students
        System.out.println("===== All Students =====");

        for (Student student : service.getAllStudents()) {
            System.out.println(student);
        }

        // Search existing student
        System.out.println("\n===== Search Student =====");
        System.out.println(service.searchStudent(101));

        // Search missing student
        System.out.println("\n===== Search Missing Student =====");
        System.out.println(service.searchStudent(999));

        // Update student course
        System.out.println("\n===== Update Student =====");

        Student updatedStudent = new Student(
                101, "Rahul", "rahul@gmail.com", "Spring", 22);

        System.out.println(service.updateStudent(updatedStudent));
        System.out.println(service.searchStudent(101));

        // Delete student
        System.out.println("\n===== Delete Student =====");
        System.out.println(service.deleteStudent(102));

        // Display remaining students
        System.out.println("\n===== Remaining Students =====");

        for (Student student : service.getAllStudents()) {
            System.out.println(student);
        }

        // Test invalid student
        System.out.println("\n===== Invalid Student Test =====");

        try {
            service.registerStudent(
                    new Student(0, "", "", "", 0));
        } catch (IllegalArgumentException e) {
            System.out.println(e.getMessage());
        }

        context.close();
    }
}
