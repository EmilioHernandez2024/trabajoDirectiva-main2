import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FormsModule, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  titulo = "Registro de Usuarios";
  mensaje = "";
  registrado = false;
  nombre = "";
  apellido = "";
  cargo = "";

  registrar_usuario() {
    this.registrado = true;

    if (this.cargo == "Ingeniero") {
      this.mensaje = "Eres lo mejor";

    } else if (this.cargo == "Licenciado") {
      this.mensaje = "Eres lo peor";
      
    } else {
      this.mensaje = "Registrado";
    }
}

entradas: any[];

constructor(){
    this.entradas = [
        {producto: "Mnazana", Precio: 2.90 ,Stock: 12},
        {producto: "pera", Precio: 1.90,Stock: 2},
        {producto: "Shampoo", Precio: 3.90,Stock: 5},
        {producto: "Perfume", Precio: 6.80,Stock: 4},
        {producto: "Acetaminofen", Precio: 3.90,Stock: 6},
        {producto: "Juguete", Precio: 7.90,Stock: 12},
        {producto: "Cepillo", Precio: 6.90,Stock: 5},
        {producto: "Detergente", Precio: 5.90,Stock: 2}
    ];
    this.ordenarPorPrecioAscendente();
}

ordenarPorPrecioAscendente() {
    this.entradas.sort((a, b) => a.Stock - b.Stock);
}
}
