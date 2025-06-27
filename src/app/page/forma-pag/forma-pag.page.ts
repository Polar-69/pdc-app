import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonRow, IonCard, IonCardHeader, IonCardTitle, IonCol, IonCardContent, IonImg, IonText, IonIcon, IonButton, IonInput, IonItem } from '@ionic/angular/standalone';
import { HeaderComponent } from 'src/app/component/header/header.component';
import { FooterComponent } from 'src/app/component/footer/footer.component';
import { Router } from '@angular/router';

@Component({
  selector: 'app-forma-pag',
  templateUrl: './forma-pag.page.html',
  styleUrls: ['./forma-pag.page.scss'],
  standalone: true,
  imports: [IonInput, IonButton, IonIcon, IonText, IonImg, IonCardContent, IonCol, IonCardTitle, IonCardHeader, IonCard, IonRow, IonContent, IonHeader, IonTitle, IonToolbar, IonItem, HeaderComponent, FooterComponent, CommonModule, FormsModule]
})
export class FormaPagPage implements OnInit {

  selectedPag: string | undefined;
  displaySelectedPag: string = '';


  constructor(
    private router: Router,
  ) { }

  ngOnInit() {
  }
  

  /**
   * Método chamado quando a seleção do rádio muda.
   * Atualiza o texto de exibição e loga o valor.
   */
  onPagChange() {
    if (this.selectedPag) {
      // Mapeia o valor interno (value) para um texto legível para exibição
      switch (this.selectedPag) {
        case 'pix': this.displaySelectedPag = 'Pix'; break;
        case 'debito': this.displaySelectedPag = 'Débito'; break;

        default: this.displaySelectedPag = ''; break;
      }
      console.log('Forma de pagamento selecionada:', this.selectedPag, '(', this.displaySelectedPag, ')');
    } else {
      this.displaySelectedPag = '';
      console.log('Nenhuma forma de pagamento selecionada.');
    }
  }

  /**
   * Método para reiniciar a seleção do rádio.
   */
  resetSelection() {
    this.selectedPag = undefined; // Define como undefined para desmarcar todos os rádios
    this.displaySelectedPag = '';
    console.log('Seleção reiniciada.');
  }

  goToResumoComp(){
    this.router.navigateByUrl('resumo-comp');
  }
}
