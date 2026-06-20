import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class StudentService {

  private http = inject(HttpClient);

  private api = 'http://localhost:8000/students';

  getStudents() {
    return this.http.get(this.api);
  }

  addStudent(student: any) {
    return this.http.post(this.api, student);
  }

  deleteStudent(id: number) {
    return this.http.delete(`${this.api}/${id}`);
  }
}