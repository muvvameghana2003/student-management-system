import { Component, OnInit } from '@angular/core';
import { StudentService } from '../../services/student.service';
import { Student } from '../../models/student';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {

  students: Student[] = [];
  totalStudents: number = 0;
  totalCourses: number = 0;

  constructor(private studentService: StudentService) { }

  ngOnInit(): void {
    this.studentService.getStudents().subscribe({
  next: (data) => {
    this.students = data;
  },
  error: (error) => {
    console.error('Error loading students:', error);
  }
});

    this.totalStudents = this.students.length;

    this.totalCourses = new Set(
      this.students.map(student => student.course)
    ).size;
  }
}