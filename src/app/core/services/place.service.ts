import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Trail {
  id: number;
  nombre: string;
  distanciaKm: number;
  dificultad: string;
  tiempoEstimado: string;
  esLoop: boolean;
}

export interface Place {
  id: number;
  nombre: string;
  categoria: string;
  descripcion: string;
  latitud: number;
  longitud: number;
  altitud: number;
  accesible: boolean;
  cuotaEntrada: number;
  horario: string;
  amenities: string[];
  fotos: string[];
  senderos: Trail[];
}

@Injectable({
  providedIn: 'root'
})
export class PlaceService {

  
  private apiUrl = 'http://localhost:5243/api/places';

  constructor(private http: HttpClient) { }

  getPlaces(): Observable<Place[]> {
    return this.http.get<Place[]>(this.apiUrl);
  }

  getPlaceById(id: number): Observable<Place> {
    return this.http.get<Place>(`${this.apiUrl}/${id}`);
  }
}
