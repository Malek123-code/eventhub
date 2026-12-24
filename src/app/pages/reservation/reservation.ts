import { Component, computed, inject, input } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  ValidatorFn,
  Validators
} from '@angular/forms';
import { RouterLink } from '@angular/router';

import { Session } from '../../services/session';
import { Evenements } from '../../services/evenements';
import { Reservations } from '../../services/reservations';

// Validateur personnalisé : nombre de places <= places restantes
function placesRestantesValidator(
  placesDisponibles: () => number
): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const nombre = Number(control.value);

    if (!nombre || nombre < 1) return null;

    return nombre <= placesDisponibles()
      ? null
      : { placesInsuffisantes: true };
  };
}

@Component({
  selector: 'app-reservation',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './reservation.html',
  styleUrl: './reservation.css'
})
export class Reservation {
 id = input<string>();

  private fb = inject(FormBuilder);
  private session = inject(Session);
  private evenementsService = inject(Evenements);
  private reservationsService = inject(Reservations);

evenement = computed(() => {
  const id = this.id();

  if (!id) return undefined;

  return this.evenementsService.obtenirEvenement(Number(id));
});

  placesRestantes = computed(() => {
    const e = this.evenement();
    return e ? e.capacite - e.placesReservees : 0;
  });

  confirmation = false;

  formulaire = this.fb.nonNullable.group({
    nomComplet: [
      this.session.utilisateur()?.nom ?? '',
      [
        Validators.required,
        Validators.pattern(/^\s*\S+\s+\S+/)
      ]
    ],
    telephone: [
      '',
      [
        Validators.required,
        Validators.pattern(/^[0-9]{8}$/)
      ]
    ],
    nbPlaces: [
      1,
      [
        Validators.required,
        Validators.min(1),
        Validators.max(4),
        placesRestantesValidator(() => this.placesRestantes())
      ]
    ],
    reglement: [false, Validators.requiredTrue]
  });

  confirmerReservation(): void {
    this.formulaire.markAllAsTouched();

    if (this.formulaire.invalid) return;

    const evenement = this.evenement();
    const utilisateur = this.session.utilisateur();

    if (!evenement || !utilisateur) return;

    const nombre = this.formulaire.controls.nbPlaces.value;

    // Réserver les places dans le service Evenements
    const succes = this.evenementsService.reserverPlaces(
      evenement.id,
      nombre
    );

    if (!succes) {
      this.formulaire.controls.nbPlaces.updateValueAndValidity();
      return;
    }

    // Enregistrer la réservation
    this.reservationsService.ajouter({
      id: Date.now(),
      evenementId: evenement.id,
      email: utilisateur.email,
      nbPlaces: nombre,
      telephone: this.formulaire.controls.telephone.value,
      dateReservation: new Date()
    });

    this.confirmation = true;
  }
}