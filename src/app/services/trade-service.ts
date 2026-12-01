import { HttpClient } from '@angular/common/http';
import { Injectable, Service } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class TradeService {
  private api = 'http://localhost:3000/trades';

  constructor(private http: HttpClient) {}

  salvar(trade: any) {
    return this.http.post(this.api, trade);
  }

  listar() {
    return this.http.get<any[]>(`${this.api}/trades`);
  }
}
