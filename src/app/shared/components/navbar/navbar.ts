import { Component, Output, EventEmitter, inject } from '@angular/core';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { ThemeService } from '../../../core/services/theme';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [MatToolbarModule, MatButtonModule, MatIconModule],
  templateUrl: 'navbar.html',
  styleUrl: 'navbar.scss'
})
export class Navbar {
  @Output() toggleSidebar = new EventEmitter<void>();
  public themeService = inject(ThemeService);
}