export interface Flota {
  id: number;
  nombre: string;
  ciudad: string;
  buses: number;
  estado: 'Activa' | 'Mantenimiento' | 'Suspendida';
  imagen: string;
  servicios: string[];
  descripcion: string;
}