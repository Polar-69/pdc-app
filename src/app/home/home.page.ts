import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { HeaderComponent } from 'src/app/component/header/header.component';
import { FooterComponent } from '../component/footer/footer.component';
import { DataService } from '../service/data/data.service';
import { CardapioService } from '../service/cardapio/cardapio.service';
import { ToastService } from '../service/toast/toast.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports:  [HeaderComponent, IonicModule, FooterComponent, CommonModule],
})
export class HomePage implements OnInit {
  products:any
  constructor(
    private dataService: DataService,
    private cardapioService: CardapioService,
    private toastService: ToastService,
  ) {}

  ngOnInit(): void {
   console.log(localStorage);
   this.dataService.setLogin(localStorage.getItem('token') ? 'true' : 'false');
   this.getOffer();
  }

  getOffer(){
    return this.cardapioService.offer().subscribe({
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
