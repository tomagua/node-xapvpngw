import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class PokemonService {
  private apiUrl = 'https://www.dragonball-api.com/api/';

  constructor(private http: HttpClient) {}

  getPagina(nombre: string): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}${nombre.toLowerCase()}`);
  }
}


