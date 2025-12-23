import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface Coffee {
  id: number;
  name: string;
  price: number;
  description?: string; // ✅ optional (frontend will add)
}

@Injectable({ providedIn: 'root' })
export class CoffeeService {
  private baseUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  getCoffees(): Observable<Coffee[]> {
    return this.http.get<Coffee[]>(`${this.baseUrl}/coffees`);
  }
}
