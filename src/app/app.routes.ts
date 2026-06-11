import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login.component';
import { HomeComponent } from './pages/home/home.component';
import { AuthGuard } from './guards/auth.guard';
import { SalesComponent } from './pages/sales/sales.component';
import { LoadAudioComponent } from './pages/load-audio/load-audio.component';
import { AudiosComponent } from './pages/audios/audios.component';
import { TranscriptionsComponent } from './pages/transcriptions/transcriptions.component';
import { AnalysisComponent } from './pages/analysis/analysis.component';
import { ValidationsComponent } from './pages/validations/validations.component';
import { ReportsComponent } from './pages/reports/reports.component';
import { SettingsComponent } from './pages/settings/settings.component';

export const routes: Routes = [
    { path: 'login', component: LoginComponent },
  {
    path: '',
    component: HomeComponent,
    canActivate: [AuthGuard],
    children: [
      { path: 'sales', component: SalesComponent },
      { path: 'load-audio/:saleId', component: LoadAudioComponent },
      { path: 'audios', component: AudiosComponent },
      { path: 'transcriptions', component: TranscriptionsComponent },
      { path: 'analysis', component: AnalysisComponent },
      { path: 'validations', component: ValidationsComponent },
      { path: 'reports', component: ReportsComponent },
      { path: 'settings', component: SettingsComponent },
      { path: '', redirectTo: 'sales', pathMatch: 'full' }
    ]
  },
  { path: '**', redirectTo: '' }
];
