import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../core/services/Auth.service';
import { DashboardService } from '../core/services/dashboard.service';
import { User } from '../core/services/dashboard.service';
import { OnInit } from '@angular/core';
import { initFlowbite } from 'flowbite';
import { Observable } from 'rxjs';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  standalone: true, // <-- Convertido a standalone
  imports: [CommonModule], // <-- Import para tener el pipe async
  templateUrl: './dashboard.html',
  styles: ``
})
export class Dashboard implements OnInit {
  private auth = inject(AuthService);
  private router = inject(Router);
  private dashboardService = inject(DashboardService);
  
  users$!: Observable<User[]>; // <-- Propiedad para el observable
  
  ngOnInit(): void { 
    this.users$ = this.dashboardService.getUsers() as Observable<User[]>; // <-- Asigna el observable
  }

  ngAfterViewInit() {
    initFlowbite();
  }

  async logOut(){
    await this.auth.logOut();
    this.router.navigate(['auth/log-in']);
  
  }

  async updateUsers() {
  this.users$ = await this.dashboardService.getUsers() as Observable<User[]>;
  }
}