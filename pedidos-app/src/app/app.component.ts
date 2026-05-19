import { Component } from '@angular/core';
import { PedidosComponent } from './pedidos/pedidos.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [PedidosComponent],
  template: '<app-pedidos></app-pedidos>'
})
export class AppComponent {}
