import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonButton, IonItem, IonInput, IonList, IonLabel } from '@ionic/angular/standalone';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [CommonModule, FormsModule, IonHeader, IonToolbar, IonTitle, IonContent, IonButton, IonItem, IonInput, IonList, IonLabel],
})
export class HomePage {  
  miTitulo: string = 'Hola Data Binding'; 
  alumnos: string[] = ['Juna', 'Pedro', 'Maria', 'Luisa'];
  constructor() {}
  cambiarTexto(){
    this.miTitulo = 'Texto Actualizado';
  }
num1: number = 0;
num2: number = 0;
resultado: number = 0;

sumar() {
  // Asegurar conversión a número
  this.resultado = Number(this.num1) + Number(this.num2);
}

}
