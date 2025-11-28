import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonRow, IonCard, IonCardHeader, IonCardTitle, IonCol, IonCardContent, IonImg, IonText, IonIcon, IonButton, IonInput, IonItem, IonLabel, IonRadio, IonRadioGroup } from '@ionic/angular/standalone';
import { HeaderComponent } from 'src/app/component/header/header.component';
import { FooterComponent } from 'src/app/component/footer/footer.component';
import { Router } from '@angular/router';

@Component({
  selector: 'app-forma-pag',
  templateUrl: './forma-pag.page.html',
  styleUrls: ['./forma-pag.page.scss'],
  standalone: true,
  imports: [IonRadioGroup, IonRadio, IonLabel, IonInput, IonButton, IonIcon, IonText, IonImg, IonCardContent, IonCol, IonCardTitle, IonCardHeader, IonCard, IonRow, IonContent, IonHeader, IonTitle, IonToolbar, IonItem, HeaderComponent, FooterComponent, CommonModule, FormsModule]
})
export class FormaPagPage implements OnInit {

  selectedPag: string | undefined;
  displaySelectedPag: string = '';
  cart: any[] = [];

  constructor(
    private router: Router,
  ) { }

  ngOnInit() {
    this.cart = JSON.parse(localStorage.getItem('cart') || '[]');
    console.log('Carrinho carregado:', this.cart);
  }


  /**
   * Método chamado quando a seleção do rádio muda.
   * Atualiza o texto de exibição e loga o valor.
   */
 onPagChange() {
  if (this.selectedPag) {
    switch (this.selectedPag) {
      case 'pix':
        this.displaySelectedPag = 'Pix';
        break;
      case 'debito':
        this.displaySelectedPag = 'Débito';
        break;
      default:
        this.displaySelectedPag = '';
        break;
    }

    const cart = JSON.parse(localStorage.getItem('cart') || '[]');

    // Verifica que el índice 0 exista
    if (cart.length > 0) {
      // Agrega o actualiza la propiedad dentro del objeto en la posición 0
      cart[0].formaPagamento = this.selectedPag;
    } else {
      // Si el carrito está vacío, crea el primer elemento con formaPagamento
      cart.push({ formaPagamento: this.selectedPag });
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    console.log('Carrinho atualizado:', cart);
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

  /**
   * Método para selecionar a forma de pagamento ao clicar no item
   */
  selectPagamento(value: string) {
    this.selectedPag = value;
    this.onPagChange();
  }

  goToResumoComp(){
    this.router.navigateByUrl('resumo-comp');
  }
}
