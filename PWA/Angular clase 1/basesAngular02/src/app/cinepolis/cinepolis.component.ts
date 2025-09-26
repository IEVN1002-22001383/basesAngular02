import { Component } from '@angular/core';

@Component({
  selector: 'app-cinepolis',
  standalone: false,
  templateUrl: './cinepolis.component.html',
  styleUrl: './cinepolis.component.css'
})
export class CinepolisComponent {

  nombre:string ="";
  cadena:string = "";
  cantComp:string="";
  opcion:string="0";
  cantBol:string="";
  valorPagar:number=0;
  valorBoleto:number=12;
  descuento:number=0.0;

  procesar():void{
    if(parseInt(this.cantBol) <= 7 * parseInt(this.cantComp)){ //si son mas de 7 no
      if(parseInt(this.cantBol) > 5){ //mas de 5 boletos = 15% descuento
        this.descuento = 0.15;
      }else{
        if(parseInt(this.cantBol) >= 3){
          this.descuento = 0.1;
        }else{
          this.descuento = 0;
        }
      }
    //calculo pago
    this.valorPagar = (parseInt(this.cantBol) * this.valorBoleto) - ((parseInt(this.cantBol) * this.valorBoleto) * this.descuento);
    this.valorPagar = this.valorPagar - (this.valorPagar * parseFloat(this.opcion))

    if(parseInt(this.cantBol) == 1){
      this.cadena = this.nombre + ", el costo a pagar por tu boleto es de: " + this.valorPagar + "$"
    }else{
      this.cadena = this.nombre + ", el costo a pagar por tus " + this.cantBol + " boletos es de: " + this.valorPagar + "$"
    }

    }else{
      this.cadena = "no se ha podido realizar la compra debido a que se excede la cantidad posible de boletos por persona"
    }



  }



}
