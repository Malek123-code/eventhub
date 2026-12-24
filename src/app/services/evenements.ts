
import { Injectable, signal } from '@angular/core';
import { Evenement } from '../modeles/evenement';
import { EVENEMENTS_INITIAUX } from '../donnees/evenements';

@Injectable({
  providedIn: 'root'
})
export class Evenements {

  // État privé des événements
  private _evenements = signal<Evenement[]>(
    EVENEMENTS_INITIAUX
  );

  // État accessible en lecture seule
  evenements = this._evenements.asReadonly();

  // Ajouter un événement
  ajouterEvenement(evenement: Evenement): void {
    this._evenements.update(liste => [
      ...liste,
      evenement
    ]);
  }

  // Rechercher un événement par son identifiant
  obtenirEvenement(id: number): Evenement | undefined {
    return this._evenements().find(
      evenement => evenement.id === id
    );
  }

  // Calculer les places restantes
  placesRestantes(evenement: Evenement): number {
    return evenement.capacite - evenement.placesReservees;
  }

  // Réserver des places
  reserverPlaces(id: number, nombre: number): boolean {
    const evenement = this.obtenirEvenement(id);

    if (
      !evenement ||
      nombre <= 0 ||
      nombre > this.placesRestantes(evenement)
    ) {
      return false;
    }

    this._evenements.update(liste =>
      liste.map(e =>
        e.id === id
          ? {
              ...e,
              placesReservees: e.placesReservees + nombre
            }
          : e
      )
    );

    return true;
  }
  // Libérer des places après une annulation
libererPlaces(id: number, nombre: number): void {
  this._evenements.update(liste =>
    liste.map(e =>
      e.id === id
        ? {
            ...e,
            placesReservees: Math.max(
              0,
              e.placesReservees - nombre
            )
          }
        : e
    )
  );
}
}
