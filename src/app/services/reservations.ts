import { Injectable, signal, inject } from '@angular/core';
import { Reservation } from '../modeles/reservation';
import { Evenements } from './evenements';

@Injectable({
  providedIn: 'root'
})
export class Reservations {

  private listeReservations = signal<Reservation[]>([]);

  reservations = this.listeReservations.asReadonly();

  private evenementsService = inject(Evenements);

  // Ajouter une réservation
  ajouter(reservation: Reservation): void {
    this.listeReservations.update(liste => [
      ...liste,
      reservation
    ]);
  }

  // Supprimer une réservation et libérer les places
  supprimer(id: number): void {

    const reservation = this.listeReservations().find(
      r => r.id === id
    );

    if (!reservation) {
      return;
    }

    // Libérer les places dans l'événement
    this.evenementsService.libererPlaces(
      reservation.evenementId,
      reservation.nbPlaces
    );

    // Supprimer la réservation
    this.listeReservations.update(liste =>
      liste.filter(r => r.id !== id)
    );
  }

  // Récupérer les réservations d'un utilisateur
  obtenirParUtilisateur(email: string): Reservation[] {
    return this.listeReservations().filter(
      r => r.email === email
    );
  }
}