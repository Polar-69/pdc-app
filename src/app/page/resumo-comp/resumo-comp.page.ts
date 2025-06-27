import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonRow, IonButton, IonCol, IonRadio, IonLabel, IonItem, IonCardContent, IonCard, IonCardTitle, IonCardHeader, IonText } from '@ionic/angular/standalone';
import { HeaderComponent } from 'src/app/component/header/header.component';
import { FooterComponent } from 'src/app/component/footer/footer.component';

@Component({
  selector: 'app-resumo-comp',
  templateUrl: './resumo-comp.page.html',
  styleUrls: ['./resumo-comp.page.scss'],
  standalone: true,
  imports: [IonText, IonCardHeader, IonCardTitle, IonCard, IonCardContent, IonItem, IonLabel, IonRadio, IonCol, IonButton, IonRow, IonContent, IonHeader, IonTitle, IonToolbar, HeaderComponent, FooterComponent, CommonModule, FormsModule]
})
export class ResumoCompPage implements OnInit {
  summary:any = {};
  user: any = {}
  pagamento: any;
  constructor() { }

  ngOnInit() {
    this.summary = JSON.parse(localStorage.getItem('cart') || '[]');
    this.pagamento = this.summary[0]?.formaPagamento;
    this.user = JSON.parse(localStorage.getItem('user') || '{}');
    console.log('Carrinho carregado:', this.summary);
  }
}
