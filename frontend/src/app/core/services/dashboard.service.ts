import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

// 1. Definir y EXPORTAR la interfaz aquí
export interface User {
  _id: number;
  email: string;
}

@Injectable({
  providedIn: 'root'
})
export class DashboardService {

  private apiUrl = environment.API_URL;
  private http = inject(HttpClient);

  getUsers(): Observable<User[]> {
    // El interceptor se encarga del token.
    return this.http.get<User[]>(`${this.apiUrl}/users`);
  }
}

