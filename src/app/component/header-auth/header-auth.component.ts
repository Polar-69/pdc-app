import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { IonRow, IonImg, IonButton, IonCol } from "@ionic/angular/standalone";

@Component({
  selector: 'app-header-auth',
  templateUrl: './header-auth.component.html',
  styleUrls: ['./header-auth.component.scss'],
  standalone: true,
  imports:[IonRow, IonButton, IonImg, CommonModule]
})
export class HeaderAuthComponent  implements OnInit {
  login: boolean = false;
  constructor(
   private router: Router
  ) { }

  ngOnInit() {
    this.router.events.subscribe(() => {
    this.login = this.router.url.includes('login');
    });
  }

  goToLogin(){
    this.router.navigateByUrl('login');
  }

  goToSignUp(){
    this.router.navigateByUrl('singup');
  }
  goToHome(){
    this.router.navigateByUrl('home')
  }
}
