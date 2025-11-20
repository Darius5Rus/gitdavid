import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Api } from '../service/api';

@Component({
  selector: 'app-fruta',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './fruta.html',
  styleUrls: ['./fruta.css'], // ✅ siempre array
})
export class Fruta implements OnInit {
  fruits: any[] = []; // variable que el HTML recorrerá con *ngFor

  constructor(private api: Api) {}

  // 🔹 Hook del ciclo de vida: se ejecuta una vez al inicializar el componente
  ngOnInit(): void {
    this.loadFruits();
  }

  private loadFruits(): void {
    this.api.getFruits().subscribe({
      next: res => this.fruits = res,
      error: err => console.error('Error al cargar fruits', err)
    });
  }
}
