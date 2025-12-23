import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface Order {
orderId?: number;
coffeeId: number;
quantity: number;
size?: string;
type?: string;
status?: string;
grandTotal?: number;
}

@Injectable({ providedIn: 'root' })
export class OrderService {
private baseUrl = environment.apiUrl;

constructor(private http: HttpClient) {}

placeOrder(order: Order): Observable<Order> {
return this.http.post<Order>(`${this.baseUrl}/orders`, order);
}

getOrders(): Observable<Order[]> {
return this.http.get<Order[]>(`${this.baseUrl}/orders`);
}
}
