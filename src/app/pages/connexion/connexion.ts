
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { Session } from '../../services/session';

@Component({
  selector: 'app-connexion',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './connexion.html',
  styleUrl: './connexion.css'
})
export class Connexion {

  email = '';
  password = '';
  erreur = '';

  private session = inject(Session);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  seConnecter(): void {

    const resultat = this.session.connecter(
      this.email,
      this.password
    );

    if (resultat) {

      // Récupérer la page demandée avant la connexion
      const retour = this.route.snapshot.queryParams['retour'];

      // Rediriger vers cette page ou vers la liste
      this.router.navigateByUrl(retour || '/evenements');

    } else {

      this.erreur = 'Email ou mot de passe incorrect !';

    }
  }
}
