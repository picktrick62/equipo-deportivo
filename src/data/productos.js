import balon from '../assets/balon.png';
import bandas from '../assets/bandas.png';
import colchoneta from '../assets/colchoneta.png';
import cuerda from '../assets/cuerda.png';
import guantes from '../assets/guantes.png';
import mancuernas from '../assets/mancuernas.png';
import tapete from '../assets/tapete.png';
import termo from '../assets/termo.png';

export const productos = [
  {
    id: 1,
    nombre: 'Mancuernas ajustables 10 kg',
    precio: 45,
    categoria: 'Fuerza',
    imagen: mancuernas,
    stock: 0,
    emoji: '🏋️',
  },
  {
    id: 2,
    nombre: 'Colchoneta yoga premium',
    precio: 25,
    categoria: 'Yoga',
    imagen: colchoneta,
    stock: 15,
    emoji: '🧘',
  },
  {
    id: 3,
    nombre: 'Cuerda para saltar speed',
    precio: 12,
    categoria: 'Cardio',
    imagen: cuerda,
    stock: 20,
    emoji: '🪢',
  },
  {
    id: 4,
    nombre: 'Balón de fútbol profesional',
    precio: 30,
    categoria: 'Deportes',
    imagen: balon,
    stock: 10,
    emoji: '⚽',
  },
  {
    id: 5,
    nombre: 'Banda elástica de resistencia',
    precio: 8,
    categoria: 'Accesorios',
    imagen: bandas,
    stock: 30,
    emoji: '🎯',
  },
  {
    id: 6,
    nombre: 'Botella térmica 1 L',
    precio: 15,
    categoria: 'Accesorios',
    imagen: termo,
    stock: 25,
    emoji: '🥤',
  },
  {
    id: 7,
    nombre: 'Guantes de boxeo',
    precio: 35,
    categoria: 'Fuerza',
    imagen: guantes,
    stock: 6,
    emoji: '🥊',
  },
  {
    id: 8,
    nombre: 'Tapete yoga antideslizante',
    precio: 22,
    categoria: 'Yoga',
    imagen: tapete,
    stock: 12,
    emoji: '🧘‍♀️',
  },
];