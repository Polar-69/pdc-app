import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { HeaderComponent } from 'src/app/component/header/header.component';
import { FooterComponent } from '../../component/footer/footer.component';
import { CardapioService } from 'src/app/service/cardapio/cardapio.service';
import { ToastService } from 'src/app/service/toast/toast.service';
import { CommonModule } from '@angular/common';
import { DataService } from 'src/app/service/data/data.service';
import { CartService } from 'src/app/service/cart/cart.service';
import { Product } from '../../models/product.model';


@Component({
  selector: 'app-cardapio',
  templateUrl: './cardapio.page.html',
  styleUrls: ['./cardapio.page.scss'],
  standalone: true,
  imports:  [HeaderComponent, IonicModule, FooterComponent, CommonModule ]
})
export class CardapioPage {
  products: any;
  cart: any[] = [];

  constructor(
    private cardapioService: CardapioService,
    private toastService: ToastService,
    private cartService: CartService
  ) { }

  ngOnInit() {
    this.getCardapio();
  }

  getCardapio(){
    this.cardapioService.cardapio().subscribe({
      next: (res: any) => {
        this.products = res.data
      },
      error: (err: any) => {
        this.toastService.presentToast('Erro ao realizar login', 'top', 'danger');
        console.error(err);
      }
    });
  }

  addToCart(product: Product) {
  let currentCart: Product[] = JSON.parse(localStorage.getItem('cart') || '[]');
  let existingProduct = currentCart.find((item: Product) => item.idProduto === product.idProduto);

  if (existingProduct) {
    existingProduct.quantity += 1;
  } else {
    currentCart.push({ ...product, quantity: 1 });
  }
  localStorage.setItem('cart', JSON.stringify(currentCart));
  this.toastService.presentToast('Produto adicionado ao carrinho', 'top', 'success');
}


}
