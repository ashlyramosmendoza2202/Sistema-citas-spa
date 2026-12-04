import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ReservaSpa, SpaData } from '../../services/spa-data';

@Component({
  selector: 'app-reservas',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './reservas.html',
  styleUrl: './reservas.css'
})
export class Reservas {
  spa = inject(SpaData);

  cambiarEstado(r: ReservaSpa): void {
    this.spa.alternarEstado(r);
  }
}