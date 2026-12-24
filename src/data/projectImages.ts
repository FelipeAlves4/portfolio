import type { ImageMetadata } from 'astro';
import cafe from '../assets/projects/cafe-caramello.png';
import casa from '../assets/projects/casa-de-oracao.png';
import construtor from '../assets/projects/construtor.png';
import doria from '../assets/projects/doria-cucina-italiana.png';
import masterFood from '../assets/projects/master-food.png';
import nutricionista from '../assets/projects/nutricionista.png';
import ocean from '../assets/projects/ocean.png';
import psigestao from '../assets/projects/psigestao.png';
import techlearn from '../assets/projects/techlearn.png';
import vertice from '../assets/projects/vertice.webp';

/** Separado de projects.ts para os dados continuarem rodando no Node puro. */
export const projectImages: Partial<Record<string, ImageMetadata>> = {
  'cafe-caramello': cafe,
  'casa-de-oracao': casa,
  'rogeiro-construtor': construtor,
  'doria-cucina-italiana': doria,
  'master-food': masterFood,
  nutricionista,
  ocean,
  psigestao,
  techlearn,
  vertice,
};
