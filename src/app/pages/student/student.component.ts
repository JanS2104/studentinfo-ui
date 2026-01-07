import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';

import { StudentService } from '../../services/student.service';
import { Student } from '../../models/student';

@Component({
  selector: 'app-student',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './student.component.html'
})
export class StudentComponent implements OnInit {

  students: Student[] = [];
  
  // student: Student = {
  //   name: '',
  //   email: '',
  //   course: '',
  //   age: null as any
  // };

  name:any = "sasi";

  datav1 = [{
    name: "cvv",
    email: "jj@gmail.com",
    course: 'bhb',  
    age: 67
  },
  {
    name: 'gvgv',
    email: 'jj@gmail.com',
    course: 'hbh',
    age: 55
  }
]



  errors: any = {};

  constructor(private studentService: StudentService) {
    // this.loadStudents();
  }

  ngOnInit(): void {
    this.loadData();
    console.log('ngOnInit - Students:', this.students);
    
  }
  
  loadData(){
    // this.studentService.getAllStudents().subscribe({
    //   next: (data: Student[]) => {
    //     this.students = data;
       
    //     console.log('Students loaded:', this.students);
    //   },
    //   error: (err: any) => console.error('Load failed', err)

    // });
    // console.log('Students loaded:', this.students);

    this.studentService.getAllStudents().subscribe(res => {
      this.students= res;
      console.log('Students loaded:', this.students);
  });

  }


// ngAfterViewChecked(){
  
// }










































  // loadStudents(): void {
  //   this.studentService.getAllStudents().subscribe({
  //     next: (data: Student[]) => {
  //       this.students = data;
  //       console.log('Students loaded:', this.students);
  //     },
  //     error: (err: any) => console.error('Load failed', err)
      
  //   });
  //   console.log('Students loaded:', this.students);
  // }
  

  // addStudent(form: NgForm): void {

  //   if (form.invalid) return;

  //   this.studentService.addStudent(this.student).subscribe({
  //     next: (savedStudent: Student) => {
  //       this.students = [...this.students, savedStudent]; // instant UI update
  //       form.resetForm();
  //       this.student = { name: '', email: '', course: '', age: null as any };
  //     },
  //     error: (err: any) => console.error('Save failed', err)
  //   });
  // }

//   deleteStudent(id: number): void {
//     this.studentService.deleteStudent(id).subscribe(() => {
//       this.loadStudents();
//     });
//   }
}
