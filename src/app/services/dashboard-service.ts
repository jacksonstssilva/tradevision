import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class DashboardService {

  private api = 'http://localhost:3000/dashboard';

  constructor(private http: HttpClient) {}

  getDashboard(periodo: string) {
    const params = new HttpParams()
      .set('periodo', periodo);

    return this.http.get<any>(this.api, { params });
  }
}
