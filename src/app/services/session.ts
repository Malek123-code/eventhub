import { Injectable, signal, computed } from '@angular/core';
import { Utilisateur } from '../modeles/utilisateur';

@Injectable({
  providedIn: 'root'
})
export class Session {

  private _utilisateur = signal<Utilisateur | null>(null);

  utilisateur = this._utilisateur.asReadonly();

  connecte = computed(() => this.utilisateur() !== null);

  role = computed(() => this.utilisateur()?.role ?? null);

  connecter(email: string, password: string): boolean {

    if (email === 'etudiant@iset.tn' &&
        password === 'etudiant123') {

      this._utilisateur.set({
        email: email,
        nom: 'Etudiant ISET',
        role: 'etudiant'
      });

      return true;
    }

    if (email === 'club@iset.tn' &&
        password === 'club123') {

      this._utilisateur.set({
        email: email,
        nom: 'Club ISET',
        role: 'organisateur'
      });

      return true;
    }

    return false;
  }

  deconnecter(): void {
    this._utilisateur.set(null);
  }

  estConnecte(): boolean {
    return this.connecte();
  }

  estOrganisateur(): boolean {
    return this.role() === 'organisateur';
  }
}