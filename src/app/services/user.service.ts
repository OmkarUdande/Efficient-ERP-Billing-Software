import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private apiUrl = 'http://localhost:8080/api/users/signup';

  constructor(private http: HttpClient) {}

 registerUser(userData: any): Observable<any> {
  return this.http.post(this.apiUrl, userData, { responseType: 'text' });
}
loginUser(email: string, password: string): Observable<any> {
    return this.http.post(
      `http://localhost:8080/api/users/login?email=${encodeURIComponent(email)}&password=${encodeURIComponent(password)}`,
      {},
      { responseType: 'json' }
    );
}


}
