import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

interface ApiResponse {
  message: string;
  status: boolean;
  [key: string]: any;
}

@Injectable({
  providedIn: 'root'
})
export class UserServiceService {

  private baseUrl = 'http://localhost:8080/user';

  constructor(private http: HttpClient) {}

  // ✔ SIGNUP API - RETURNING TYPED RESPONSE
  signup(data: any): Observable<ApiResponse> {
    return this.http.post<ApiResponse>(`${this.baseUrl}/save`, data);
  }

  // ✔ LOGIN API
  login(data: any): Observable<any> {
    return this.http.post<any>(`${this.baseUrl}/login`, data);
  }

  // ✔ RECOVER PASSWORD
  recoverPassword(email: string): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}/recover-pwd/${email}`);
  }

  // ✔ UPDATE PASSWORD
  updatePassword(data: any): Observable<any> {
    return this.http.post<any>(`${this.baseUrl}/updatePwd`, data);
  }
}


