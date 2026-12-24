
import { Component, inject, computed } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';

import { Session } from '../../services/session';
import { Reservations } from '../../services/reservations';
import { Evenements } from '../../services/evenements';

@Component({
  selector: 'app-mes-reservations',
  standalone: true,
  imports: [DatePipe, RouterLink],
  templateUrl: './mes-reservations.html',
  styleUrl: './mes-reservations.css'
})
export class MesReservations {

  private session = inject(Session);
  private reservationsService = inject(Reservations);

  // Service des événements accessible dans le HTML
  evenementsService = inject(Evenements);

  // Récupérer automatiquement les réservations
  // de l'utilisateur connecté
  mesReservations = computed(() => {

    const utilisateur = this.session.utilisateur();

    if (!utilisateur) {
      return [];
    }

    return this.reservationsService.obtenirParUtilisateur(
      utilisateur.email
    );
  });

  // Annuler une réservation
  annulerReservation(id: number): void {
    this.reservationsService.supprimer(id);
  }
}
