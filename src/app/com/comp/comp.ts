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

export class comp {
  nombre: string = '';
  dragonball: any = null;
  error: boolean = false;

  constructor(private paginaService: PaginaService) {}

  buscarDragonball() {
    this.paginaService.getDragonball().subscribe({
      next: (data: any) => {
        this.dragonball = data;
        this.error = false;
      },
      error: () => {
        this.dragonball = null;
        this.error = true;
      },
    });
  }
}