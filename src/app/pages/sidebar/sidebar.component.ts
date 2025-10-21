// src/app/pages/sidebar.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <nav style="width: 200px; background: #f0f0f0; padding: 10px;">
      <ul style="list-style: none; padding: 0;">
        <li><a routerLink="/map">Inicio</a></li>
        <li><a routerLink="/places">Lugares</a></li>
        <li><a routerLink="/trails">Senderos</a></li>
      </ul>
    </nav>
  `
})
export class SidebarComponent {}
