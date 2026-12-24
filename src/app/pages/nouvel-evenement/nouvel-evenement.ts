
import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import { Evenements } from '../../services/evenements';
import { Evenement, Categorie } from '../../modeles/evenement';

@Component({
  selector: 'app-nouvel-evenement',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './nouvel-evenement.html',
  styleUrl: './nouvel-evenement.css'
})
export class NouvelEvenement {
  private fb = inject(FormBuilder);
  private evenementsService = inject(Evenements);
  private router = inject(Router);

  categories: Categorie[] = [
    'atelier',
    'conference',
    'competition',
    'sortie'
  ];

  formulaire = this.fb.nonNullable.group({
    titre: ['', Validators.required],
    description: ['', Validators.required],
    categorie: ['atelier' as Categorie, Validators.required],
    club: ['', Validators.required],
    date: ['', Validators.required],
    lieu: ['', Validators.required],
    capacite: [20, [Validators.required, Validators.min(1)]],
    gratuit: [true]
  });

  erreur = '';

  creerEvenement(): void {
    this.formulaire.markAllAsTouched();

    if (this.formulaire.invalid) return;

    const valeurs = this.formulaire.getRawValue();

    const nouvelEvenement: Evenement = {
      id: Date.now(),
      titre: valeurs.titre,
      description: valeurs.description,
      categorie: valeurs.categorie,
      club: valeurs.club,
      date: new Date(valeurs.date),
      lieu: valeurs.lieu,
      capacite: valeurs.capacite,
      placesReservees: 0,
      gratuit: valeurs.gratuit
    };

    this.evenementsService.ajouterEvenement(nouvelEvenement);

    this.router.navigate(['/evenements']);
  }
}
