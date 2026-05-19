import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { PedidoDetalhe, PedidoResumo } from './pedido.model';

@Injectable({ providedIn: 'root' })
export class PedidosService {
  private readonly apiPedidos = `${environment.apiUrl}/pedidos`;

  constructor(private readonly http: HttpClient) {}

  listar(status: string): Observable<PedidoResumo[]> {
    const params = status ? new HttpParams().set('status', status) : undefined;
    return this.http.get<PedidoResumo[]>(this.apiPedidos, { params });
  }

  obterPorId(id: number): Observable<PedidoDetalhe> {
    return this.http.get<PedidoDetalhe>(`${this.apiPedidos}/${id}`);
  }
}
