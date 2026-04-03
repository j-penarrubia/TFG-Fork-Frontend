import { Component, signal, inject, OnInit } from '@angular/core';
import { RouterOutlet, Router, ActivatedRoute } from '@angular/router';
import { MatSidenavModule } from '@angular/material/sidenav';
import { Sidebar } from '../../shared/components/sidebar/sidebar';
import { Navbar } from '../../shared/components/navbar/navbar';

@Component({
  selector: 'app-app-layout',
  standalone: true,
  imports: [RouterOutlet, MatSidenavModule, Sidebar, Navbar],
  templateUrl: './app-layout.html',
  styleUrl: './app-layout.scss',
})
export class AppLayout implements OnInit {
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  
  isCollapsed = signal(false);

  ngOnInit() {
    this.checkAndCleanToken();
  }

  toggle() {
    this.isCollapsed.update(v => !v);
  }

  private checkAndCleanToken() {
    const fragment = this.route.snapshot.fragment;
    if (fragment && fragment.includes('access_token')) {
      this.router.navigate([], { 
        relativeTo: this.route, 
        fragment: undefined, 
        replaceUrl: true 
      });
    }
  }
}