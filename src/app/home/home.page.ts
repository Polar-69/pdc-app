import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { HeaderComponent } from 'src/app/component/header/header.component';
import { FooterComponent } from '../component/footer/footer.component';
import { DataService } from '../service/data/data.service';
import { CardapioService } from '../service/cardapio/cardapio.service';
import { ToastService } from '../service/toast/toast.service';
import { CommonModule } from '@angular/common';
import { Product } from '../models/product.model';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports:  [HeaderComponent, IonicModule, FooterComponent, CommonModule],
})
export class HomePage implements OnInit {
  products:any
  cart: any[] = [];
  constructor(
    private dataService: DataService,
    private cardapioService: CardapioService,
    private toastService: ToastService,
  ) {}

  ngOnInit(): void {
   this.dataService.setLogin(localStorage.getItem('token') ? 'true' : 'false');
   this.getOffer();
   console.log('Token:', localStorage);
  }

  getOffer(){
    return this.cardapioService.offer().subscribe({
      next: (res: any) => {
        console.log(res);
        this.products = res.data
      },
      error: (err: any) => {
        this.toastService.presentToast('Erro ao buscar ofertas', 'top', 'danger');
        console.error(err);
      }
    });
  }

  addToCart(product: Product) {
    let currentCart: Product[] = JSON.parse(localStorage.getItem('cart') || '[]');
    let existingProduct = currentCart.find((item: Product) => item.idProduto === product.idProduto);

    if (existingProduct) {
      existingProduct.quantity += 1;
      this.toastService.presentToast('Produto adicionado ao carrinho', 'bottom', 'success');
    } else {
      currentCart.push({ ...product, quantity: 1 });
      this.toastService.presentToast('Produto adicionado ao carrinho', 'bottom', 'success');
    }
    localStorage.setItem('cart', JSON.stringify(currentCart));
  }
}
