import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { EstadoCitaSpa, ReservaSpa, SpaData } from '../../services/spa-data';

@Component({
  selector: 'app-panel-principal',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './panel-principal.html',
  styleUrl: './panel-principal.css'
})
export class PanelPrincipal {
  spa = inject(SpaData);

  get citas(): ReservaSpa[] {
    return this.spa.reservas;
  }

  cambiarEstado(id: number, nuevoEstado: EstadoCitaSpa): void {
    this.spa.actualizarEstado(id, nuevoEstado);
  }

  restablecerSoloUnaClienta(): void {
    this.spa.reiniciarSoloInicial();
  }

  get totalCitas(): number {
    return this.citas.length;
  }

  get confirmadasCount(): number {
    return this.citas.filter((c) => c.estado === 'Confirmada').length;
  }

  get pendientesCount(): number {
    return this.citas.filter((c) => c.estado === 'Pendiente').length;
  }

  get canceladasCount(): number {
    return this.citas.filter((c) => c.estado === 'Cancelado').length;
  }
}