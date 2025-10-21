import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { PlaceService, Place } from '../../core/services/place.service';

@Component({
  selector: 'app-place-detail',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div *ngIf="place">
      <h2>{{ place.nombre }} ({{ place.categoria }})</h2>
      <p>{{ place.descripcion }}</p>
      <p>Lat/Lon: {{ place.latitud }}, {{ place.longitud }}</p>
      <p>Altitud: {{ place.altitud }} m</p>
      <p>Accesible: {{ place.accesible ? 'Sí' : 'No' }}</p>
      <p>Cuota de entrada: {{ place.cuotaEntrada | currency }}</p>
      <p>Horario: {{ place.horario }}</p>

      <h3>Galería</h3>
      <div *ngFor="let foto of place.fotos">
        <img [src]="foto" width="200" style="margin-right: 10px;">
      </div>

      <h3>Amenities</h3>
      <span *ngFor="let a of place.amenities" style="padding:5px; border:1px solid #ccc; margin:2px; display:inline-block;">
        {{ a }}
      </span>

      <h3>Senderos</h3>
      <table border="1" cellpadding="5">
        <tr>
          <th>Nombre</th>
          <th>Distancia (km)</th>
          <th>Dificultad</th>
          <th>Tiempo estimado</th>
          <th>Loop</th>
        </tr>
        <tr *ngFor="let s of place.senderos">
          <td>{{ s.nombre }}</td>
          <td>{{ s.distanciaKm }}</td>
          <td>{{ s.dificultad }}</td>
          <td>{{ s.tiempoEstimado }}</td>
          <td>{{ s.esLoop ? 'Sí' : 'No' }}</td>
        </tr>
      </table>
    </div>
  `
})
export class PlaceDetailComponent implements OnInit {
  place!: Place;

  constructor(private route: ActivatedRoute, private placeService: PlaceService) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.placeService.getPlaceById(id).subscribe(data => this.place = data);
  }
}
