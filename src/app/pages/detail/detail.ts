
import { Component, computed, inject, input } from '@angular/core';
import { DatePipe, DecimalPipe } from '@angular/common';
import { RouterLink } from '@angular/router';

import { Evenements } from '../../services/evenements';
import { EtatPlacesPipe } from '../../pipes/etat-places-pipe';

@Component({
  selector: 'app-detail',
  standalone: true,
  imports: [DatePipe, DecimalPipe, RouterLink, EtatPlacesPipe],
  templateUrl: './detail.html',
  styleUrl: './detail.css'
})
export class Detail {

  // Récupérer l'identifiant depuis l'URL
  id = input.required<string>();

  private serviceEvenements = inject(Evenements);

  // Rechercher l'événement correspondant
  evenement = computed(() =>
    this.serviceEvenements.obtenirEvenement(Number(this.id()))
  );

  // Calculer les places restantes
  placesRestantes = computed(() => {
    const e = this.evenement();

    return e ? e.capacite - e.placesReservees : 0;
  });

  // Calculer le pourcentage de remplissage
  pourcentage = computed(() => {
    const e = this.evenement();

    if (!e || e.capacite <= 0) return 0;

    return (e.placesReservees / e.capacite) * 100;
  });

  estTermine(): boolean {
    const e = this.evenement();

    return e ? new Date(e.date) < new Date() : false;
  }
}
