import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { AuthService } from 'src/app/service/auth/auth.service';
import { DataService } from 'src/app/service/data/data.service';
import { chevronDownCircle, exitOutline, personAddOutline, personCircleOutline } from 'ionicons/icons';
@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
  imports:[IonicModule, CommonModule]
})
export class HeaderComponent  implements OnInit {
  login: boolean = false;
  constructor(
    private router: Router,
    private dataService: DataService,
    private authService: AuthService,
  ) {
    addIcons({personCircleOutline, chevronDownCircle, exitOutline})
  }

 ngOnInit() {
  const token = localStorage.getItem('token');
  console.log('Token en LocalStorage:', token);

  if (token) {
    const loginValue = this.dataService.getLogin();
    this.login = loginValue === "true"; // Convierte correctamente el valor
    console.log('Estado de login:', this.login);
  }
}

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
    this.dataService.setLogin('false');
    window.location.reload();
  }
}
