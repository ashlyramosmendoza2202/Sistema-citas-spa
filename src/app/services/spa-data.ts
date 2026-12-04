import { Injectable } from '@angular/core';

export type EstadoCitaSpa = 'Confirmada' | 'Pendiente' | 'Cancelado';

export interface ReservaSpa {
  id: number;
  cliente: string;
  servicio: string;
  terapeuta: string;
  fecha: string;
  hora: string;
  estado: EstadoCitaSpa;
}

const STORAGE_KEY = 'ashlux_spa_reservas_v2';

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

  private reservaInicial: ReservaSpa[] = [
    {
      id: 101,
      cliente: 'Laura Gómez',
      servicio: 'Masaje Geotermal con Piedras Volcánicas',
      terapeuta: 'Valeria Mendoza',
      fecha: '2026-11-28',
      hora: '10:00 AM',
      estado: 'Confirmada'
    }
  ];

  get reservas(): ReservaSpa[] {
    try {
      localStorage.removeItem('ashlux_citas_spa_v1');
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        return [...this.reservaInicial];
      }
      const parsed = JSON.parse(raw) as ReservaSpa[];
      return Array.isArray(parsed) && parsed.length > 0
        ? parsed
        : [...this.reservaInicial];
    } catch {
      return [...this.reservaInicial];
    }
  }

  private guardarLista(lista: ReservaSpa[]): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(lista));
    } catch {
      // Ignora si localStorage no está disponible
    }
  }

  agregarReserva(nuevaReserva: Partial<ReservaSpa>): void {
    const actual = this.reservas;
    const siguienteId =
      actual.length > 0
        ? Math.max(...actual.map((r) => r.id)) + 1
        : 101;

    const nuevaLista: ReservaSpa[] = [
      ...actual,
      {
        id: siguienteId,
        cliente: nuevaReserva.cliente ?? '',
        servicio: nuevaReserva.servicio ?? this.servicios[0].nombre,
        terapeuta: nuevaReserva.terapeuta ?? this.terapeutas[0].nombre,
        fecha: nuevaReserva.fecha ?? '2026-12-04',
        hora: nuevaReserva.hora ?? '10:00 AM',
        estado: nuevaReserva.estado ?? 'Confirmada'
      }
    ];
    this.guardarLista(nuevaLista);
  }

  actualizarEstado(id: number, nuevoEstado: EstadoCitaSpa): void {
    const actualizada = this.reservas.map((r) =>
      r.id === id ? { ...r, estado: nuevoEstado } : r
    );
    this.guardarLista(actualizada);
  }

  alternarEstado(r: ReservaSpa): void {
    const siguiente: EstadoCitaSpa = r.estado === 'Confirmada' ? 'Pendiente' : 'Confirmada';
    this.actualizarEstado(r.id, siguiente);
  }

  reiniciarSoloInicial(): void {
    this.guardarLista([...this.reservaInicial]);
  }
}