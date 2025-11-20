import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http'; // cliente HTTP para hacer peticiones
import { Observable } from 'rxjs'; // para listar la api 

@Injectable({
  providedIn: 'root',
})
export class Api {
   private apiUrl = 'https://api.api-onepiece.com/v2/fruits/en';

  constructor(private http: HttpClient) {}

  // Obtener todas las frutas
  getFruits(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }
}
