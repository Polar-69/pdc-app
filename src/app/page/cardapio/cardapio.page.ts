import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { HeaderComponent } from 'src/app/component/header/header.component';
import { FooterComponent } from '../../component/footer/footer.component';
import { CardapioService } from 'src/app/service/cardapio/cardapio.service';
import { ToastService } from 'src/app/service/toast/toast.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-cardapio',
  templateUrl: './cardapio.page.html',
  styleUrls: ['./cardapio.page.scss'],
  standalone: true,
  imports:  [HeaderComponent, IonicModule, FooterComponent, CommonModule ]
})
export class CardapioPage {
  products: any;
  constructor(
    private cardapioService: CardapioService,
    private toastService: ToastService,
  ) { }

  ngOnInit() {
    this.getCardapio();
  }

  getCardapio(){
    this.cardapioService.cardapio().subscribe({
      next: (res: any) => {
        this.products = res.data
        console.log(this.products);
      },
      error: (err: any) => {
        this.toastService.presentToast('Erro ao realizar login', 'top', 'danger');
        console.error(err);
      }
    });
  }

}
