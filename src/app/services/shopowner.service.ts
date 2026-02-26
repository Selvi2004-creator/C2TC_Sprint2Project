
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API_BASE_URL } from './api.config';

export type ShopOwner = {
  id?: number;
  name: string;
  email: string;
  password?: string;
  active?: boolean;
  totalRevenue?: number;
  totalOrders?: number;
};

@Injectable({
  providedIn: 'root',
})
export class ShopownerService {
  private base = `${API_BASE_URL}/shopowner`;

  constructor(private http: HttpClient) {}

  // READ: get all owners
  getAll(): Observable<ShopOwner[]> {
    return this.http.get<ShopOwner[]>(this.base);
  }

  // CREATE: register
  create(owner: ShopOwner): Observable<ShopOwner> {
    return this.http.post<ShopOwner>(`${this.base}/register`, owner);
  }

  // UPDATE: update by id
  update(id: number, owner: ShopOwner): Observable<ShopOwner> {
    return this.http.put<ShopOwner>(`${this.base}/${id}`, owner);
  }

  // DELETE: delete by id
  delete(id: number): Observable<string> {
    return this.http.delete(`${this.base}/delete/${id}`, { responseType: 'text' });
  }



// LOGIN
login(email: string, password: string): Observable<ShopOwner | string> {
  return this.http.post<ShopOwner | string>(`${this.base}/login`, { email, password });
}

// COUNT
countOwners(): Observable<number> {
  return this.http.get<number>(`${this.base}/count`);
}

// DASHBOARD
getDashboard(): Observable<any> {
  return this.http.get<any>(`${this.base}/dashboard`);
}

// SEARCH BY EMAIL
searchByEmail(email: string): Observable<ShopOwner | string> {
  return this.http.get<ShopOwner | string>(`${this.base}/search`, { params: { email } });
}


// ACTIVATE
activate(id: number) {
  return this.http.put(`${this.base}/activate/${id}`, null, { responseType: 'text' });
}

// DEACTIVATE
deactivate(id: number) {
  return this.http.put(`${this.base}/deactivate/${id}`, null, { responseType: 'text' });
}

// CHANGE PASSWORD
changePassword(id: number, newPassword: string) {
  return this.http.put(
    `${this.base}/change-password/${id}`,
    null,
    { params: { newPassword }, responseType: 'text' }
  );
}

// ADD REVENUE + ORDERS
addRevenue(id: number, revenue: number, orders: number) {
  return this.http.put(
    `${this.base}/add-revenue/${id}`,
    null,
    { params: { revenue, orders }, responseType: 'text' }
  );
}

}
