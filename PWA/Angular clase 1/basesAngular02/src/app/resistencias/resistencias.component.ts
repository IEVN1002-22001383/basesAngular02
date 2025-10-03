import { Component } from '@angular/core';
import { ResistenciasCalculos } from './resistencias-calculos';

export interface Resistencia {
  color: string;
  valor: number;
  multiplicador: number;
}

export interface Tolerancia {
  color: string;
  valor: number;
  porcentaje: string;
}


@Component({
  selector: 'app-resistencias',
  standalone: false,
  templateUrl: './resistencias.component.html',
  styleUrl: './resistencias.component.css'
})
export class ResistenciasComponent {
  //valores para las id --- se definen comparando los valores obtenidos del html
  primeraBanda:string = "empty";
  segundaBanda:string = "empty";
  terceraBanda:string = "empty";
  toleranciaBanda:string = "empty";

  //Valores que se obtienen desde el html
  primerValor:string = "";
  segundoValor:string = "";
  multiplicador:number = 0;
  tolerancia:number = 0;

  //valores de operaciones y que se muestran en el html
  ohms:number = 0;
  ohmsMax:number = 0;
  ohmsMin:number = 0;


   resistencias: Resistencia[] =[
    {
      color: "black",
      valor: 0,
      multiplicador: 1
    },
    {
      color: "brown",
      valor: 1,
      multiplicador: 10
    },
    {
      color: "red",
      valor: 2,
      multiplicador: 100
    },
    {
      color: "orange",
      valor: 3,
      multiplicador: 1000
    },
    {
      color: "yellow",
      valor: 4,
      multiplicador: 10000
    },
    {
      color: "green",
      valor: 5,
      multiplicador: 100000
    },
    {
      color: "blue",
      valor: 6,
      multiplicador: 1000000
    },
    {
      color: "purple",
      valor: 7,
      multiplicador: 10000000
    },
    {
      color: "gray",
      valor: 8,
      multiplicador: 100000000
    },
    {
      color: "ash",
      valor: 9,
      multiplicador: 1000000000
    }
  ]

  tolerancias: Tolerancia[]=[
    {
      color: "golden",
      valor: 0.05,
      porcentaje: "5%"
    },
    {
      color: "plata",
      valor: 0.1,
      porcentaje: "10%"
    },
  ]

  ejecutarCalculo(): void {
    const resultado = ResistenciasCalculos.sacarValores(
      this.primerValor, this.segundoValor, this.multiplicador, this.tolerancia,
      this.resistencias, this.tolerancias
    );

    this.primeraBanda = resultado.primeraBanda;
    this.segundaBanda = resultado.segundaBanda;
    this.terceraBanda = resultado.terceraBanda;
    this.toleranciaBanda = resultado.toleranciaBanda;
    this.ohms = resultado.ohms;
    this.ohmsMax = resultado.ohmsMax;
    this.ohmsMin = resultado.ohmsMin;

    console.log(resultado)
  }

}
