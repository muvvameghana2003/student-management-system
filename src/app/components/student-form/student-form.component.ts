
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { StudentService } from '../../services/student.service';
import { Student } from '../../models/student';

@Component({
  selector: 'app-student-form',
  templateUrl: './student-form.component.html',
  styleUrls: ['./student-form.component.css']
})
export class StudentFormComponent implements OnInit {

  studentForm!: FormGroup;
  isEditMode = false;
  studentId!: number;

  constructor(
    private fb: FormBuilder,
    private studentService: StudentService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {

    this.studentForm = this.fb.group({
      fullName: ['', [
        Validators.required,
        Validators.minLength(2)
      ]],
      email: ['', [
        Validators.required,
        Validators.email
      ]],
      course: ['', Validators.required],
      age: ['', [
        Validators.required,
        Validators.min(16),
        Validators.max(100)
      ]]
    });

    const id = this.route.snapshot.paramMap.get('id');

    if (id) {
      this.isEditMode = true;
      this.studentId = Number(id);

      this.studentService.getStudentById(this.studentId)
        .subscribe({
          next: (student) => {
            this.studentForm.patchValue(student);
          },
          error: (error) => {
            console.error('Error loading student:', error);
            alert('Student not found!');
            this.router.navigate(['/students']);
          }
        });
    }
  }

  onSubmit(): void {

    if (this.studentForm.invalid) {
      this.studentForm.markAllAsTouched();
      return;
    }

    const student: Student = {
      id: this.isEditMode ? this.studentId : 0,
      fullName: this.studentForm.value.fullName,
      email: this.studentForm.value.email,
      course: this.studentForm.value.course,
      age: Number(this.studentForm.value.age)
    };

    if (this.isEditMode) {

      this.studentService.updateStudent(this.studentId, student)
        .subscribe({
          next: () => {
            alert('Student updated successfully!');
            this.router.navigate(['/students']);
          },
          error: (error) => {
            console.error('Update failed:', error);
            alert('Unable to update student.');
          }
        });

    } else {

      this.studentService.addStudent(student)
        .subscribe({
          next: () => {
            alert('Student added successfully!');
            this.router.navigate(['/students']);
          },
          error: (error) => {
            console.error('Add failed:', error);
            alert('Unable to add student.');
          }
        });
    }
  }

  onCancel(): void {
    this.router.navigate(['/students']);
  }
}
