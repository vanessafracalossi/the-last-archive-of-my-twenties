/** Intervalo (ms) entre a entrada de uma foto e a seguinte. */
export const PHOTO_STAGGER = 70

/** Atraso (ms) da entrada da foto na posição `index` da grade. */
export function enterDelayFor(index: number) {
  return index * PHOTO_STAGGER
}

/**
 * Velocidade de cada foto na rolagem (px por px rolado). Variar entre as
 * fotos dá a sensação de profundidade.
 */
export function driftFor(index: number) {
  return 0.15 + (index % 4) * 0.07
}
