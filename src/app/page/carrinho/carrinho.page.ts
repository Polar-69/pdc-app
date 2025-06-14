import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonRow, IonCard, IonCardHeader, IonCardTitle, IonCol, IonCardContent, IonImg, IonText, IonIcon, IonButton, IonInput } from '@ionic/angular/standalone';
import { HeaderComponent } from 'src/app/component/header/header.component';
import { FooterComponent } from 'src/app/component/footer/footer.component';
import { addIcons } from 'ionicons';
import { add, remove } from 'ionicons/icons';
import { DataService } from 'src/app/service/data/data.service';
import { CartService } from 'src/app/service/cart/cart.service';
import { Product } from 'src/app/models/product.model';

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
  price: number = 0;
  desc: number = 0;
  delivery: number = 0;
  total: number = 0;
  cart: Product[] = [];
  constructor(
    private cartService: CartService,
    private cdRef: ChangeDetectorRef,
  ) {
    addIcons({add,remove});
   }

  ionViewWillEnter() {
  this.loadCart();
  this.calculateSubtotal();
    this.calculateTotal();
  }
  ngOnInit() {
    this.cart = JSON.parse(localStorage.getItem('cart') || '[]');
    console.log('cantidad de productos',this.cart);
    this.loadCart();
    this.calculateSubtotal();
    this.calculateTotal();

  }

 loadCart() {
  this.cart = JSON.parse(localStorage.getItem('cart') || '[]');
}

increaseQuantity(item: Product) {
  let currentCart: Product[] = JSON.parse(localStorage.getItem('cart') || '[]');
  let existingProduct = currentCart.find(product => product.idProduto === item.idProduto);

  if (existingProduct) {
    existingProduct.quantity += 1;
    localStorage.setItem('cart', JSON.stringify(currentCart));
  }

  this.loadCart();
  this.calculateSubtotal();
  this.calculateTotal();
}

decreaseQuantity(item: Product) {
  let currentCart: Product[] = JSON.parse(localStorage.getItem('cart') || '[]');
  let existingProduct = currentCart.find(product => product.idProduto === item.idProduto);

  if (existingProduct && existingProduct.quantity > 1) {
    existingProduct.quantity -= 1;
    localStorage.setItem('cart', JSON.stringify(currentCart));
  } else if (existingProduct) {
    currentCart = currentCart.filter(product => product.idProduto !== item.idProduto);
    localStorage.setItem('cart', JSON.stringify(currentCart));
  }
  this.loadCart();
  this.calculateSubtotal();
  this.calculateTotal();
}

  removeItems(){
    this.items -=1;
    this.calculateSubtotal();
    this.calculateTotal();
  }

  calculateSubtotal() {
    this.subTotal = this.cart.reduce((acc, item) => {
    console.log(`Processing: valorProd=${item.valorProd}, quantity=${item.quantity}`);

    const valorProd = Number(item.valorProd) || 0;
    const quantity = Number(item.quantity) || 1; // Assign 1 if empty

    return acc + (valorProd * quantity);
  }, 0);

  console.log('Subtotal value:', this.subTotal);
}

  calculateTotal(){
    this.total = this.subTotal + this.delivery - this.desc;
  }

  clearCart(){
    this.cartService.clearCart();
    window.location.reload();

  }
}
