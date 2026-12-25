import { Injectable } from '@angular/core';
import { Student } from '../models/student';

@Injectable({
  providedIn: 'root'
})
export class StudentService {

  private students: Student[] = [];
  private nextId: number = 1;

  getStudents(): Student[] {
    return this.students;
  }

  addStudent(student: Student): void {
    student.id = this.nextId++;
    this.students.push(student);
  }

  getStudentById(id: number): Student | undefined {
    return this.students.find(s => s.id === id);
  }

  updateStudent(student: Student): void {
    const index = this.students.findIndex(
      s => s.id === student.id
    );

    if (index !== -1) {
      this.students[index] = student;
    }
  }

  deleteStudent(id: number): void {
    this.students = this.students.filter(
      s => s.id !== id
    );
  }

  searchStudents(keyword: string): Student[] {
    const search = keyword.trim().toLowerCase();

    return this.students.filter(s =>
      s.fullName.toLowerCase().includes(search) ||
      s.email.toLowerCase().includes(search) ||
      s.course.toLowerCase().includes(search)
    );
  }
}