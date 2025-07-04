import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonCard } from '@ionic/angular/standalone';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login-funcionario',
  templateUrl: './login-funcionario.page.html',
  styleUrls: ['./login-funcionario.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, IonCard, CommonModule, FormsModule]
})
export class LoginFuncionarioPage implements OnInit {

  constructor(
    private router: Router,
  ) {}

  ngOnInit() {
  }

  goToEsqSen(){
    this.router.navigateByUrl('esqueceu-senha');
  }
}
