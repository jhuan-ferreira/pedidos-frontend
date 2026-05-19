export interface PedidoResumo {
  id: number;
  clienteNome: string;
  status: string;
  total: number;
  criadoEm: string;
}

export interface PedidoDetalhe extends PedidoResumo {
  itens: PedidoItem[];
}

export interface PedidoItem {
  produtoId: number;
  produtoNome: string;
  quantidade: number;
  precoUnitario: number;
  subtotal: number;
}
