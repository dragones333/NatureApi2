import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PlaceService, Place } from '../../core/services/place.service';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-places',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <h2>Lugares</h2>
    <table border="1" cellpadding="5">
      <tr>
        <th>Nombre</th>
        <th>Categoría</th>
        <th>Acción</th>
      </tr>
      <tr *ngFor="let place of places">
        <td>{{ place.nombre }}</td>
        <td>{{ place.categoria }}</td>
        <td>
          <a [routerLink]="['/places', place.id]">Ver detalle</a>
        </td>
      </tr>
    </table>
  `
})
export class PlacesComponent implements OnInit {
  places: Place[] = [];

  constructor(private placeService: PlaceService) {}

  ngOnInit(): void {
    this.placeService.getPlaces().subscribe(data => this.places = data);
  }
}
