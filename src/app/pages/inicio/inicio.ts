import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-inicio',
  imports: [RouterLink],
  templateUrl: './inicio.html',
  styleUrl: './inicio.css'
})
export class Inicio {
  mostrarFilosofia = false;

  experiencias = [
    {
      titulo: 'Masajes & Relax',
      subtitulo: 'Liberación profunda',
      imagen: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=700',
      ruta: '/servicios'
    },
    {
      titulo: 'Faciales & Glow',
      subtitulo: 'Piel luminosa y sana',
      imagen: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=700',
      ruta: '/servicios'
    },
    {
      titulo: 'Rituales Corporales',
      subtitulo: 'Cacao, rosas y renovación',
      imagen: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=700',
      ruta: '/servicios'
    },
    {
      titulo: 'Especialistas',
      subtitulo: 'Atención profesional',
      imagen: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=700',
      ruta: '/terapeutas'
    },
    {
      titulo: 'Salas & Cabinas',
      subtitulo: 'Espacios privados',
      imagen: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=700',
      ruta: '/instalaciones'
    }
  ];

  toggleFilosofia() {
    this.mostrarFilosofia = !this.mostrarFilosofia;
  }
}