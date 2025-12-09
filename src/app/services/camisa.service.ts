import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { camisa } from '../interface/camisa';

@Injectable({
  providedIn: 'root'
})
export class CamisaService {
  private api = 'http://localhost:3000/camisas';


  constructor(private http: HttpClient) {}

  getAll(): Observable<camisa[]> {
    return this.http.get<camisa[]>(this.api).pipe(catchError(this.handleError));
  }

  getById(id: string): Observable<camisa> {
    return this.http.get<camisa>(`${this.api}/${id}`).pipe(catchError(this.handleError));
  }

  create(payload: Partial<camisa>): Observable<camisa> {
    return this.http.post<camisa>(this.api, payload).pipe(catchError(this.handleError));
  }

  update(id: string, payload: Partial<camisa>): Observable<camisa> {
    return this.http.put<camisa>(`${this.api}/${id}`, payload).pipe(catchError(this.handleError));
  }

  delete(id: string): Observable<void> {
    return this.http.delete<void>(`${this.api}/${id}`).pipe(catchError(this.handleError));
  }

  private handleError(err: HttpErrorResponse) {
    console.error('CamisaService error', err);
    return throwError(() => new Error(err.error?.message || 'Erro na requisição de camisas'));
  }
}
