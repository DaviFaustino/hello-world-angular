import { Component, inject, Input } from '@angular/core';
import { Envia } from '../services/envia';

@Component({
  selector: 'app-about',
  imports: [],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {
  private envia = inject(Envia);
  feliz = true;
  items = ['Item 1', 'Item 2', 'Item 3'];

  submit() {
    this.envia.submit();
  }
  mostrar() {
    return this.envia.deveMostrarTitulo;
  }
}
