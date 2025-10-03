import { Resistencia, Tolerancia } from './resistencias.component';

export class ResistenciasCalculos {

  static sacarValores(primerValor: string, segundoValor: string, multiplicador: number,
    tolerancia: number, resistencias: Resistencia[], tolerancias: Tolerancia[]) {
    let primeraBanda = "empty";
    let segundaBanda = "empty";
    let terceraBanda = "empty";
    let toleranciaBanda = "empty";

    for (const res of resistencias) {
      if (parseInt(primerValor) == res.valor) {
        primeraBanda = res.color;
      }
      if (parseInt(segundoValor) == res.valor) {
        segundaBanda = res.color;
      }
      if (multiplicador == res.multiplicador) {
        terceraBanda = res.color;
      }
    }

    for (const tol of tolerancias) {
      if (tolerancia == tol.valor) {
        toleranciaBanda = tol.color;
      }
    }

    const { ohms, ohmsMax, ohmsMin } = this.calcular(primerValor, segundoValor, multiplicador, tolerancia);

    return {
      primeraBanda,
      segundaBanda,
      terceraBanda,
      toleranciaBanda,
      ohms,
      ohmsMax,
      ohmsMin
    };
  }

  private static calcular(primerValor: string, segundoValor: string, multiplicador: number,
    tolerancia: number) {
    const concatenacion = primerValor + segundoValor;
    const ohms = parseInt(concatenacion) * multiplicador;
    const ohmsMax = ohms + ohms * tolerancia;
    const ohmsMin = ohms - ohms * tolerancia;

    return { ohms, ohmsMax, ohmsMin };
  }
}
