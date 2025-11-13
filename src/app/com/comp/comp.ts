import { Component } from '@angular/core';
import { PaginaService } from '../../ejercicio/test';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-comp',
  templateUrl: './comp.html',
  styleUrl: './comp.css',
  imports: [CommonModule, FormsModule],
})
export class Comp {
  nombre: string = '';
  pagina: any = null;
  error: boolean = false;
  buscarPaginaService: any;
  paginaService: any;

  constructor() {}

  buscarPagina() {
    this.paginaService.getPagina(this.nombre).subscribe({
      next: (data: any) => {
        this.pagina = data;
        this.error = false;
      },
    });
  }
}
