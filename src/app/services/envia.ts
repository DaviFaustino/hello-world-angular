import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Envia {
  deveMostrarTitulo = false;

  submit() {
    console.log(this.deveMostrarTitulo);
    this.deveMostrarTitulo = !this.deveMostrarTitulo;
  }
}
