import { Component } from '@angular/core';

@Component({
  selector: 'app-opera-bas',
  standalone: false,
  templateUrl: './opera-bas.component.html',
  styleUrl: './opera-bas.component.css'
})
export class OperaBasComponent {

  num1:string="";
  num2:string="";
  res:string="";
  op:string="";


  calcular():void{
    switch(this.op){
      case "sum":
          this.res=(parseInt(this.num1)+parseInt(this.num2)).toString();
        break;
      case "rest":
        this.res=(parseInt(this.num1)-parseInt(this.num2)).toString();
        break;
      case "mul":
        this.res=(parseInt(this.num1)*parseInt(this.num2)).toString();
        break;
      case "divi":
        this.res=(parseInt(this.num1)/parseInt(this.num2)).toString();
        break;

    }
  }

  sumar():void{
    this.op = "sumar";
  }
  restar():void{
    this.op = "restar";
  }
  multiplicar():void{
    this.op = "multiplicar";
  }
  dividir():void{
    this.op = "dividir";
  }



}
