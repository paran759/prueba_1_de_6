import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface material_reciclable {
  idDigitacion: number,
  nombreResponsable: string,
  pesoRecolectado: number,
  tipoMaterial: string
}

@Component({
  imports: [FormsModule],
  selector: 'app-reciclaje',
  styleUrl: './reciclaje.css',
  templateUrl: './reciclaje.html',
})
export class Reciclaje {
  id = 0;
  material: material_reciclable [] = [];
  nombre = "";
  peso = 0;
  tipo = "";

  datoCorrecto = false

  validador(){
    if(this.nombre !== "" && this.peso !== 0 && this.tipo !== ""){
      this.datoCorrecto = true
    }
  }

  registrarDesechos(){
    const desecho = {"idDigitacion": this.id, 
      "nombreResponsable":this.nombre, 
      "pesoRecolectado": this.peso,
      "tipoMaterial": this.tipo
    }
  this.material.push(desecho);

  this.id++
  this.nombre = "";
  this.peso = 0;
  this.tipo = "";
  }

  eliminarReciclaje(idEliminar: number){
    idEliminar = this.id;
    this.material.pop();
  }

  totalRegistrados(){
    return this.material.length
  }
}
