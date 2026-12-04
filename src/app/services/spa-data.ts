import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class SpaData {
  servicios = [
    {
      id: 1,
      nombre: 'Masaje Geotermal con Piedras Volcánicas',
      categoria: 'Masajes',
      precio: 3500,
      duracion: '75 min',
      descripcion: 'Terapia profunda que combina masaje sueco con piedras basálticas calientes para liberar tensión muscular y equilibrar energía.',
      imagen: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=600'
    },
    {
      id: 2,
      nombre: 'Ritual Facial Rose Quartz & Ácido Hialurónico',
      categoria: 'Tratamientos Faciales',
      precio: 4200,
      duracion: '60 min',
      descripcion: 'Limpieza profunda seguida de masaje con rodillos de cuarzo rosa y mascarilla iluminadora para hidratar y revitalizar el rostro.',
      imagen: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=600'
    },
    {
      id: 3,
      nombre: 'Exfoliación Corporal de Cacao & Vainilla',
      categoria: 'Tratamientos Corporales',
      precio: 2800,
      duracion: '50 min',
      descripcion: 'Renovación celular completa utilizando cacao orgánico, sales suaves y extracto de vainilla para una piel aterciopelada.',
      imagen: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=600'
    },
    {
      id: 4,
      nombre: 'Drenaje Linfático & Relax Corporal',
      categoria: 'Masajes',
      precio: 3200,
      duracion: '60 min',
      descripcion: 'Movimientos suaves y rítmicos orientados a reducir retención de líquidos, activar la circulación y aportar ligereza.',
      imagen: 'https://images.unsplash.com/photo-1519823551278-64ac92734fb1?w=600'
    },
    {
      id: 5,
      nombre: 'Glow Express & Preparación de Evento',
      categoria: 'Tratamientos Faciales',
      precio: 2600,
      duracion: '45 min',
      descripcion: 'Tratamiento revitalizante express con hidratación profunda y acabado luminoso ideal antes de una ocasión especial.',
      imagen: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600'
    }
  ];

  terapeutas = [
    { id: 1, nombre: 'Valeria Mendoza', especialidad: 'Masoterapia & Piedras Calientes', experiencia: '6 años', imagen: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400' },
    { id: 2, nombre: 'Camila Duarte', especialidad: 'Cosmetología & Faciales Rose Quartz', experiencia: '5 años', imagen: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400' },
    { id: 3, nombre: 'Sofía Almonte', especialidad: 'Aromaterapia & Rituales Corporales', experiencia: '4 años', imagen: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400' },
    { id: 4, nombre: 'Natalia Ferreras', especialidad: 'Estética Facial & Cuidado de la Piel', experiencia: '5 años', imagen: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400' },
    { id: 5, nombre: 'Daniela Rosario', especialidad: 'Drenaje Linfático & Relajación Integral', experiencia: '7 años', imagen: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400' }
  ];

  instalaciones = [
    { nombre: 'Suite Blush VIP', capacidad: '2 personas', descripcion: 'Cabina privada en tonos cálidos con jacuzzi de hidromasaje y aromaterapia de rosas.', imagen: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=600' },
    { nombre: 'Salón de Hidroterapia Cacao', capacidad: '6 personas', descripcion: 'Circuito de aguas termales, sauna seco y baño de vapor relajante.', imagen: 'https://images.unsplash.com/photo-1519823551278-64ac92734fb1?w=600' },
    {
      nombre: 'Cabina de Exfoliación & Envoltura Corporal',
      capacidad: '1 persona',
      descripcion: 'Espacio acondicionado con ducha privada y rituales suavizantes para renovar la textura de la piel.',
      imagen: 'https://images.unsplash.com/photo-1519823551278-64ac92734fb1?w=600'
    },
    {
      nombre: 'Sala de Belleza & Preparación Glam',
      capacidad: '2 personas',
      descripcion: 'Tocador iluminado y cómodo pensado para retoques estéticos, maquillaje y preparación previa a eventos.',
      imagen: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600'
    }
  ];

  reservas = [
    { id: 101, cliente: 'Laura Gómez', servicio: 'Masaje Geotermal con Piedras Volcánicas', terapeuta: 'Valeria Mendoza', fecha: '2026-11-28', hora: '10:00 AM', estado: 'Confirmada' },
    { id: 102, cliente: 'Mariana Pérez', servicio: 'Ritual Facial Rose Quartz & Ácido Hialurónico', terapeuta: 'Camila Duarte', fecha: '2026-11-28', hora: '02:00 PM', estado: 'Pendiente' },
    { id: 103, cliente: 'Andrea Castillo', servicio: 'Exfoliación Corporal de Cacao & Vainilla', terapeuta: 'Sofía Almonte', fecha: '2026-12-04', hora: '11:30 AM', estado: 'Confirmada' },
    { id: 104, cliente: 'Valentina Mejía', servicio: 'Drenaje Linfático & Relax Corporal', terapeuta: 'Daniela Rosario', fecha: '2026-12-05', hora: '04:00 PM', estado: 'Pendiente' }
  ];

  agregarReserva(nuevaReserva: any) {
    this.reservas.push({
      id: this.reservas.length + 101,
      ...nuevaReserva,
      estado: 'Confirmada'
    });
  }
}