import { Component, OnInit, OnDestroy } from '@angular/core';
import { RouterModule, Router, NavigationEnd } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';
import { TitleService } from '../../services/title.service';
import { filter } from 'rxjs/operators';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit, OnDestroy {
  activeMenu: string = '';
  currentTitle: string = 'Carga de audio comercial';
  showUserMenu: boolean = false;
  userName: string = 'smallco';
  userRole: string = 'Supervisor de Calidad';

  private routerSubscription: Subscription;

  constructor(
    private authService: AuthService,
    private router: Router,
    private titleService: TitleService
  ) {
    this.routerSubscription = this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe(() => {
      this.updateTitleByUrl();
    });
  }

  ngOnInit(): void {
    this.updateTitleByUrl();
    this.titleService.title$.subscribe(title => {
      if (title) this.currentTitle = title;
    });
  }

  ngOnDestroy(): void {
    this.routerSubscription?.unsubscribe();
  }

  private updateTitleByUrl(): void {
    const url = this.router.url;
    if (url.includes('/load-audio')) this.currentTitle = 'Carga de audio comercial';
    else if (url.includes('/audios')) this.currentTitle = 'Audios cargados';
    else if (url.includes('/transcriptions')) this.currentTitle = 'Transcripciones';
    else if (url.includes('/analysis')) this.currentTitle = 'Análisis de llamadas';
    else if (url.includes('/validations')) this.currentTitle = 'Validaciones';
    else if (url.includes('/reports')) this.currentTitle = 'Reportes';
    else if (url.includes('/settings')) this.currentTitle = 'Configuración';
    else this.currentTitle = 'AgenticBOT';
  }

  setActive(menu: string): void {
    this.activeMenu = menu;
  }

  logout(): void {
    this.authService.logout();
  }

  toggleUserMenu(): void {
    this.showUserMenu = !this.showUserMenu;
  }
}