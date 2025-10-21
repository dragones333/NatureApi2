import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import * as mapboxgl from 'mapbox-gl';
import { PlaceService, Place } from '../../core/services/place.service';

@Component({
  selector: 'app-map',
  standalone: true,
  imports: [CommonModule],
  template: `<div id="map" style="width: 100%; height: 500px;"></div>`
})
export class MapComponent implements OnInit {
  map!: mapboxgl.Map;
  token = 'pk.eyJ1IjoianVhbmZyOTciLCJhIjoiY2x4cnhqZGZpMWUzdTJrb2Qxd2k5Z3huYSJ9.Kp99lB1snn3xzzi26jKy4w';

  constructor(private placeService: PlaceService) {}

  ngOnInit(): void {
    this.map = new mapboxgl.Map({
      container: 'map',
      style: 'mapbox://styles/mapbox/streets-v11',
      center: [-101.684168, 21.121626],
      zoom: 13,
      accessToken: this.token
    });

    this.placeService.getPlaces().subscribe((places: Place[]) => {
      places.forEach(place => {
        new mapboxgl.Marker()
          .setLngLat([place.longitud, place.latitud])
          .setPopup(new mapboxgl.Popup({ offset: 25 }).setText(place.nombre))
          .addTo(this.map);
      });
    });
  }
}
