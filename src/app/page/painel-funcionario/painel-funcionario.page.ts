import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar } from '@ionic/angular/standalone';
import { Router } from '@angular/router';

@Component({
  selector: 'app-painel-funcionario',
  templateUrl: './painel-funcionario.page.html',
  styleUrls: ['./painel-funcionario.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule]
})
export class PainelFuncionarioPage implements OnInit {

  constructor(
    private router: Router,
  ) { }

  ngOnInit() {
  }
  goToEstoque(){
    this.router.navigateByUrl('estoque');
  }

}
