import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MapComponent } from './pages/map.component/map.component';
import { PlacesComponent } from './pages/places.component/places.component';
import { PlaceDetailComponent } from './pages/place-detail.component/place-detail.component';

const routes: Routes = [
  { path: '', redirectTo: 'map', pathMatch: 'full' },
  { path: 'map', component: MapComponent },
  { path: 'places', component: PlacesComponent },
  { path: 'places/:id', component: PlaceDetailComponent },
  { path: '**', redirectTo: 'map' } 
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
