import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CustModel } from '../models/cust.model';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class CustService {
  private baseUrl = environment.apiUrl; // e.g. '/api/feedbacks'

  constructor(private http: HttpClient) { }

  getAll(): Observable<CustModel[]> {
    return this.http.get<CustModel[]>(this.baseUrl);
  }

  get(id: number): Observable<CustModel> {
    return this.http.get<CustModel>(`${this.baseUrl}/${id}`); // Corrected
  }

  create(payload: CustModel): Observable<CustModel> {
    return this.http.post<CustModel>(this.baseUrl, payload);
  }

  update(id: number, payload: CustModel): Observable<CustModel> {
    return this.http.put<CustModel>(`${this.baseUrl}/${id}`, payload); // Corrected
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`); // Corrected
  }
}