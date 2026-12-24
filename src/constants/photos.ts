import photo001 from '../assets/home/001.webp'
import photo002 from '../assets/home/002.webp'
import photo003 from '../assets/home/003.webp'
import photo004 from '../assets/home/004.webp'
import photo005 from '../assets/home/005.webp'
import photo006 from '../assets/home/006.webp'
import photo007 from '../assets/home/007.webp'
import photo008 from '../assets/home/008.webp'
import photo009 from '../assets/home/009.webp'
import photo010 from '../assets/home/010.webp'
import photo011 from '../assets/home/011.webp'
import photo012 from '../assets/home/012.webp'
import photo013 from '../assets/home/013.webp'
import photo014 from '../assets/gallery/014.webp'
import photo015 from '../assets/gallery/015.webp'
import photo016 from '../assets/gallery/016.webp'
import type { Photo } from '../types/photo'

/**
 * Fotos da grade da home, na ordem dos números (001, 002...).
 * A 13ª aparece só no desktop.
 *
 * Para trocar uma foto, substitua o arquivo em src/assets/home (quadrado,
 * de preferência WebP) e atualize o `alt`. Itens sem `src` aparecem como
 * placeholder.
 */
export const HOME_PHOTOS: Photo[] = [
  {
    src: photo001,
    alt: 'Sentada num balanço de madeira, sorrindo e segurando um chifre de beber',
  },
  { src: photo002, alt: 'Selfie com o cabelo rosa' },
  { src: photo003, alt: 'Rindo debaixo de uma cachoeira' },
  { src: photo004, alt: 'Fazendo sinal de paz numa orla à noite' },
  {
    src: photo005,
    alt: 'Encostada num pilar à noite, com uma perna levantada',
  },
  {
    src: photo006,
    alt: 'De chapéu branco, com bigode e cavanhaque de fantasia',
  },
  { src: photo007, alt: 'Sorrindo com uma prancha de bodyboard' },
  { src: photo008, alt: 'Selfie de franja e sombra azul nos olhos' },
  { src: photo009, alt: 'Selfie no espelho com um celular antigo' },
  { src: photo010, alt: 'Selfie com óculos de aviador' },
  { src: photo011, alt: 'Criança segurando um coelho de pelúcia' },
  { src: photo012, alt: 'Criança sorrindo, sentada numa mureta' },
  { src: photo013, alt: 'Criança de pé ao lado de uma planta' },
]

/**
 * Fotos da galeria entre a confirmação de presença e o acervo.
 * A numeração continua a da home (014, 015, 016).
 * Para trocar uma foto, substitua o arquivo em src/assets/gallery (quadrado,
 * de preferência WebP) e atualize o `alt`.
 */
export const GALLERY_PHOTOS: Photo[] = [
  { src: photo014, alt: 'Criança sorrindo, de cabelo comprido' },
  { src: photo015, alt: 'Sorrindo de aparelho nos dentes' },
  {
    src: photo016,
    alt: 'Selfie sorrindo, de óculos e tiara com corações de pelúcia',
  },
]
