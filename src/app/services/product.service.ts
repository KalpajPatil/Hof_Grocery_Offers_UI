import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, Observable, throwError } from 'rxjs';
import { AldiProduct } from '../models/aldi-product.model';
import { KauflandProduct } from '../models/kaufland-product.model';
import { ErrorResponse } from '../models/error-response.model';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  //private errorModel:ErrorResponse;
  private apiUrl = 'http://localhost:9094/products'; // Adjust to your Spring Boot URL

  constructor(private http: HttpClient) { }

  getAldiProducts(): Observable<AldiProduct[]> {
    return this.http.get<AldiProduct[]>(`${this.apiUrl}/aldi`).pipe(
      catchError(this.handleError));;
  }

  getKauflandProducts(): Observable<KauflandProduct[]> {
    return this.http.get<KauflandProduct[]>(`${this.apiUrl}/kaufland`).pipe(
      catchError(this.handleError));
  }

  private handleError(error: HttpErrorResponse): Observable<never> {
    let errorMessage = 'An error occurred while fetching products.';
    
    if (error.error instanceof ErrorEvent) {
      // Client-side error
      errorMessage = `Error: ${error.error}`;
    } else {
      // Server-side error
      if (error.error && error.error.errorMessage) {
        errorMessage = error.error.errorMessage;
      } else {
        errorMessage = `Server returned code ${error.status}, error message is: ${error.message}`;
      }
    }
    
    return throwError(() => errorMessage);
  }
  
}
