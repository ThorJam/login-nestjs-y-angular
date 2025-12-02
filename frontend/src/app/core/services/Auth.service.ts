import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { tap } from 'rxjs/operators';
import { environment } from '../../../environments/environment';
import { StorageService } from '../../../app/shared/data-access/storage.service';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private apiUrl = environment.API_URL; // Reemplaza con tu URL base de la API

  private http = inject(HttpClient);
  private storage = inject(StorageService);


  signUp(email: string, password: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/auth/sign-up`, {email, password}).pipe(tap(response => {
      if (response) {
      this.storage.setItem('session', response);
      }
    }));
  }

   logIn(email: string, password: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/auth/log-in`, { email, password }).pipe(
      tap((response) => {
        if (response) {
          this.storage.setItem('session', response);
        }
      })
    );
  }

  logOut(): void {
    return this.storage.removeItem('session');
  }

  refreshToken(): Observable<any> {
    const session = this.storage.getItem('session');
    if (!session || !session.refreshToken) {
      // Devuelve un observable que emite un error
      return throwError(() => new Error('No refresh token found in session'));
    }

    return this.http.post(`${this.apiUrl}/auth/refresh`, { id: session._id, email: session.email}).pipe(
tap((newSession) => {
        // On success, update the session in storage with the new tokens.
        this.storage.setItem('session', newSession);
      })
    );
  }
}
