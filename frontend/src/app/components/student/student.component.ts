import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StudentService } from '../../services/student.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-student',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './student.component.html',
  styleUrl: './student.component.css'
})
export class StudentComponent {

  private service = inject(StudentService);

  students: any[] = [];
   student = {
    name: '',
    email: '',
    course: ''
  };

 ngOnInit() {
    this.loadStudents();
  }

  loadStudents() {
    this.service.getStudents().subscribe((data:any) => {
      this.students = data;
    });
  }

  saveStudent() {
    this.service.addStudent(this.student)
      .subscribe(() => {

        this.student = {
          name: '',
          email: '',
          course: ''
        };

        this.loadStudents();
      });
  }

  deleteStudent(id: number) {
    this.service.deleteStudent(id)
      .subscribe(() => {
        this.loadStudents();
      });
  }
}