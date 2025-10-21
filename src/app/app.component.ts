import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SidebarComponent } from './pages/sidebar/sidebar.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [SidebarComponent, RouterOutlet],
  template: `
    <div style="display: flex; height: 100vh;">
      <app-sidebar></app-sidebar>
      <div style="flex: 1; padding: 10px;">
        <router-outlet></router-outlet>
      </div>
    </div>
  `
})
export class AppComponent {}
