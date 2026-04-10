/**
 * Hub do app: cada botão navega para uma rota (cadastro, lista-cadastros, pagar, receber, login).
 * O nome da rota deve existir em `app.routes.ts`.
 */
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonButton, IonList, IonItem, IonIcon } from '@ionic/angular/standalone';
import { Router } from '@angular/router';

@Component({
  selector: 'app-menu',
  templateUrl: './menu.page.html',
  styleUrls: ['./menu.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, IonButton, IonList, IonItem, IonIcon, CommonModule, FormsModule]
})
export class MenuPage {

  constructor(private router: Router) { }

  /** Navega para `/${rota}`; ex.: `lista-cadastros` → `/lista-cadastros`. */
  navegar(rota: string) {
    this.router.navigate([`/${rota}`]);
  }
}
