import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonRow, IonCard, IonCardHeader, IonCardTitle, IonCol, IonCardContent, IonImg, IonText, IonIcon, IonButton, IonInput } from '@ionic/angular/standalone';
import { HeaderComponent } from 'src/app/component/header/header.component';
import { FooterComponent } from 'src/app/component/footer/footer.component';
import { addIcons } from 'ionicons';
import { add, remove } from 'ionicons/icons';

@Component({
  selector: 'app-carrinho',
  templateUrl: './carrinho.page.html',
  styleUrls: ['./carrinho.page.scss'],
  standalone: true,
  imports: [IonInput, IonButton, IonIcon, IonText, IonImg, IonCardContent, IonCol, IonCardTitle, IonCardHeader, IonCard, IonRow, IonContent, IonHeader, IonTitle, IonToolbar, HeaderComponent, FooterComponent, CommonModule, FormsModule]
})
export class CarrinhoPage implements OnInit {
  items: number = 1;
  subTotal: number = 0;
  price: number = 10.50;
  desc: number = 0;
  delivery: number = 0;
  total: number = 0;
  constructor() {
    addIcons({add,remove});
   }
  ngOnInit() {
    this.calculateSubtotal();
    this.calculateTotal();
  }

  addItems() {
    this.items += 1;
    this.calculateSubtotal();
    this.calculateTotal();
  }

  removeItems(){
    this.items -=1;
    this.calculateSubtotal();
    this.calculateTotal();
  }

  calculateSubtotal() {
    this.subTotal = this.items * this.price;
  }

  calculateTotal(){
    this.total = this.subTotal + this.delivery - this.desc;
  }

}
