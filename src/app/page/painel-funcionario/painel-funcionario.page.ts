import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonButton, IonIcon } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { logOutOutline } from 'ionicons/icons';
import { Router } from '@angular/router';


@Component({
  selector: 'app-painel-funcionario',
  templateUrl: './painel-funcionario.page.html',
  styleUrls: ['./painel-funcionario.page.scss'],
  standalone: true,
  imports: [IonIcon, IonButton, IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule]
})
export class PainelFuncionarioPage implements OnInit {

  constructor(
    private router: Router,
  ) {
      addIcons({logOutOutline}); }

  ngOnInit() {
  }

  goToEstoque() {
    this.router.navigateByUrl('estoque');
  }

  goToHome() {
    this.router.navigateByUrl('home');
  }
}
