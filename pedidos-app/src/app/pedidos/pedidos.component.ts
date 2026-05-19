import { CommonModule, CurrencyPipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { finalize } from 'rxjs';
import { PedidoDetalhe, PedidoResumo } from './pedido.model';
import { PedidosService } from './pedidos.service';

@Component({
  selector: 'app-pedidos',
  standalone: true,
  imports: [CommonModule, FormsModule, CurrencyPipe],
  templateUrl: './pedidos.component.html',
  styleUrl: './pedidos.component.css'
})
export class PedidosComponent implements OnInit {
  readonly statusDisponiveis = ['', 'Aberto', 'Confirmado', 'Cancelado'];
  statusSelecionado = '';
  pedidos: PedidoResumo[] = [];
  pedidoSelecionado?: PedidoDetalhe;
  carregando = false;
  mensagemErro = '';

  constructor(private readonly pedidosService: PedidosService) {}

  ngOnInit(): void {
    this.consultar();
  }

  consultar(): void {
    this.carregando = true;
    this.mensagemErro = '';
    this.pedidoSelecionado = undefined;

    this.pedidosService.listar(this.statusSelecionado)
      .pipe(finalize(() => this.carregando = false))
      .subscribe({
        next: (pedidos) => this.pedidos = pedidos,
        error: () => this.mensagemErro = 'Não foi possível consultar os pedidos.'
      });
  }

  selecionar(pedido: PedidoResumo): void {
    this.mensagemErro = '';

    this.pedidosService.obterPorId(pedido.id).subscribe({
      next: (detalhe) => this.pedidoSelecionado = detalhe,
      error: () => this.mensagemErro = 'Não foi possível carregar o detalhe do pedido.'
    });
  }
}
