
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { StudentService } from '../../services/student.service';
import { Student } from '../../models/student';

@Component({
  selector: 'app-student-list',
  templateUrl: './student-list.component.html',
  styleUrls: ['./student-list.component.css']
})
export class StudentListComponent implements OnInit {

  students: Student[] = [];
  allStudents: Student[] = [];
  searchText: string = '';

  constructor(
    private studentService: StudentService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadStudents();
  }

  // Get students from backend
  loadStudents(): void {
    this.studentService.getStudents().subscribe({
      next: (data) => {
        this.allStudents = data;
        this.searchStudents();
      },
      error: (error) => {
        console.error('Error loading students:', error);
      }
    });
  }

  // Search students
  searchStudents(): void {
    const search = this.searchText.trim().toLowerCase();

    this.students = this.allStudents.filter(s =>
      s.fullName.toLowerCase().includes(search) ||
      s.email.toLowerCase().includes(search) ||
      s.course.toLowerCase().includes(search)
    );
  }

  // Navigate to edit page
  editStudent(id: number): void {
    this.router.navigate(['/edit-student', id]);
  }

  // Delete student
  deleteStudent(id: number): void {
    if (confirm('Are you sure you want to delete this student?')) {

      this.studentService.deleteStudent(id).subscribe({
        next: () => {
          alert('Student deleted successfully!');
          this.loadStudents();
        },
        error: (error) => {
          console.error('Error deleting student:', error);
          alert('Unable to delete student.');
        }
      });

    }
  }
}
