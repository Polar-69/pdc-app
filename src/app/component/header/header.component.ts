import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { IonicModule } from '@ionic/angular';
@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
  imports:[IonicModule]
})
export class HeaderComponent  implements OnInit {

  constructor(
    private router: Router
  ) { }

  ngOnInit() {}

  goToSingup(){
    this.router.navigateByUrl('singup');
  }

  goToLogin(){
    this.router.navigateByUrl('login');
  }
  goToHome(){
    this.router.navigateByUrl('home')
  }
  goToCardapio(){
    this.router.navigateByUrl('cardapio');
  }
  goToCarrinho(){
    this.router.navigateByUrl('carrinho');
  }
}
