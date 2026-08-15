import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-box',
  imports: [],
  templateUrl: './box.html',
  styleUrl: './box.css',
})
export class Box {
  @Input() minhaPropsDeFora!: string;
  // @Input("name") minhaPropsDeFora!: string;
  @Output() emitindoValor = new EventEmitter<string>();

  emitirValor() {
    this.emitindoValor.emit('valor emitido do box');
  }
}
