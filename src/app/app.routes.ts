
import { Routes } from '@angular/router';
import { Introuvable } from './pages/introuvable/introuvable';
import { Liste } from './pages/liste/liste';
import { Connexion } from './pages/connexion/connexion';
import { Reservation } from './pages/reservation/reservation';
import { MesReservations } from './pages/mes-reservations/mes-reservations';
import { NouvelEvenement } from './pages/nouvel-evenement/nouvel-evenement';

import { authGuard } from './guards/auth-guard';
import { organisateurGuard } from './guards/organisateur-guard';

export const routes: Routes = [

  { path: '', redirectTo: 'evenements', pathMatch: 'full' },

  { path: 'liste', redirectTo: 'evenements', pathMatch: 'full' },

  { path: 'evenements', component: Liste },

  {
    path: 'evenements/:id/reserver',
    component: Reservation,
    canActivate: [authGuard]
  },

  {
    path: 'evenements/:id',
    loadComponent: () =>
      import('./pages/detail/detail').then(m => m.Detail)
  },

  { path: 'connexion', component: Connexion },

  {
    path: 'mes-reservations',
    component: MesReservations,
    canActivate: [authGuard]
  },

  {
    path: 'organisateur/nouveau',
    component: NouvelEvenement,
    canActivate: [organisateurGuard]
  },

  { path: '**', component: Introuvable }
];
