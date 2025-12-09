import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { chuteira } from '../interface/chuteira';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class ChuteiraService {

  private apiUrl = 'http://localhost:3000/chuteiras';

  constructor(private http: HttpClient) {}


  getAll(): Observable<chuteira[]> {
    return this.http.get<chuteira[]>(this.apiUrl).pipe(catchError(this.handleError));
  }

  getById(id: string): Observable<chuteira> {
    return this.http.get<chuteira>(`${this.apiUrl}/${id}`).pipe(catchError(this.handleError));
  }

  create(payload: Partial<chuteira>): Observable<chuteira> {
    return this.http.post<chuteira>(this.apiUrl, payload).pipe(catchError(this.handleError));
  }

  update(id: string, payload: Partial<chuteira>): Observable<chuteira> {
    return this.http.put<chuteira>(`${this.apiUrl}/${id}`, payload).pipe(catchError(this.handleError));
  }

  delete(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`).pipe(catchError(this.handleError));
  }

  private handleError(err: HttpErrorResponse) {
    console.error('ChuteiraService error', err);
    return throwError(() => new Error(err.error?.message || 'Erro na requisição de chuteiras'));
  }
}
