import { Component } from '@angular/core';
import { race } from 'rxjs';
import { Heroes } from '../heroes';

@Component({
  selector: 'app-heroes-list',
  standalone: false,
  templateUrl: './heroeslist.component.html',
})
export class HeroeslistComponent {

listFilter:string='';
muestraImg:boolean = true;
showImage(){
  this.muestraImg=!this.muestraImg;
}

heroes:Heroes[]=[
  {
    imagen: "https://dragonball-api.com/characters/goku_normal.webp",
    nombre:"Goku",
    descripcion:"Kakaroto",
    raza:"Saiyan",
    ki:9000
  },
  {
    imagen: "https://dragonball-api.com/characters/vegeta_normal.webp",
    nombre:"Vegeta",
    descripcion:"777",
    raza:"Saiyan",
    ki:2500
  },
  {
    imagen: "https://dragonball-api.com/characters/picolo_normal.webp",
    nombre:"Picolo",
    descripcion:"Aura farmer",
    raza:"Namekiano",
    ki:9000
  },
  {
    imagen: "https://dragonball-api.com/characters/Freezer.webp",
    nombre:"Freezer",
    descripcion:"Racista",
    raza:"Demonio del frio",
    ki:9000
  }
]
}
