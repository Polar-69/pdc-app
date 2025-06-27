import { Component } from '@angular/core';
import { IonApp, IonRouterOutlet, IonHeader, IonMenu, IonMenuToggle, IonToolbar, IonTitle, IonContent, IonItem, IonList, IonImg } from '@ionic/angular/standalone';
import { FooterComponent } from './component/footer/footer.component';
import { Router } from '@angular/router';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  imports: [IonImg, IonList, IonItem, IonHeader, IonApp, IonRouterOutlet,IonMenu, IonMenuToggle, IonToolbar, IonTitle, IonContent, FooterComponent],
})
export class AppComponent {
  constructor(
    private router: Router,
  ) {}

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

  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
   // this.dataService.setLogin('false');
    window.location.reload();
  }
}
