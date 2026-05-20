import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { PedidoDetalhe, PedidoResumo } from './pedido.model';

@Injectable({ providedIn: 'root' })
export class PedidosService {
  private readonly apiPedidos = `${environment.apiUrl}/pedidos`;

  constructor(private readonly http: HttpClient) {}

  listar(status: string): Observable<PedidoResumo[]> {
    const params = status ? new HttpParams().set('status', status) : undefined;
    return this.http.get<PedidoApi[]>(this.apiPedidos, { params }).pipe(
      map((pedidos) => pedidos.map((pedido) => this.normalizarResumo(pedido)))
    );
  }

  obterPorId(id: number): Observable<PedidoDetalhe> {
    return this.http.get<PedidoDetalheApi>(`${this.apiPedidos}/${id}`).pipe(
      map((pedido) => this.normalizarDetalhe(pedido))
    );
  }

  private normalizarDetalhe(pedido: PedidoDetalheApi): PedidoDetalhe {
    return {
      ...this.normalizarResumo(pedido),
      itens: (pedido.itens ?? pedido.Itens ?? []).map((item) => ({
        produtoId: item.produtoId ?? item.ProdutoId,
        produtoNome: item.produtoNome ?? item.ProdutoNome,
        quantidade: item.quantidade ?? item.Quantidade,
        precoUnitario: item.precoUnitario ?? item.PrecoUnitario,
        subtotal: item.subtotal ?? item.Subtotal
      }))
    };
  }

  private normalizarResumo(pedido: PedidoApi): PedidoResumo {
    return {
      id: pedido.id ?? pedido.Id,
      clienteNome: pedido.clienteNome ?? pedido.ClienteNome,
      status: pedido.status ?? pedido.Status,
      total: pedido.total ?? pedido.Total,
      criadoEm: pedido.criadoEm ?? pedido.CriadoEm
    };
  }
}

type PedidoApi = Partial<PedidoResumo> & {
  Id: number;
  ClienteNome: string;
  Status: string;
  Total: number;
  CriadoEm: string;
};

type PedidoDetalheApi = PedidoApi & {
  itens?: PedidoItemApi[];
  Itens?: PedidoItemApi[];
};

type PedidoItemApi = {
  produtoId?: number;
  ProdutoId: number;
  produtoNome?: string;
  ProdutoNome: string;
  quantidade?: number;
  Quantidade: number;
  precoUnitario?: number;
  PrecoUnitario: number;
  subtotal?: number;
  Subtotal: number;
};
