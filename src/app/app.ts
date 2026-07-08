import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EmployeeService, Employee } from './services/employee.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App implements OnInit {

  employees: Employee[] = [];

  constructor(
    private employeeService: EmployeeService,
    private cd: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadEmployees();
  }

  loadEmployees(): void {

    this.employeeService.getEmployees().subscribe({

      next: (data: Employee[]) => {

        console.log("Employees received:", data);

        this.employees = data;

        console.log("Employees Length:", this.employees.length);

        this.cd.detectChanges();

      },

      error: (err) => {
        console.error(err);
      }

    });

  }

}