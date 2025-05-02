import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { IonRow, IonImg, IonButton, IonCol } from "@ionic/angular/standalone";

@Component({
  selector: 'app-header-auth',
  templateUrl: './header-auth.component.html',
  styleUrls: ['./header-auth.component.scss'],
  standalone: true,
  imports:[IonRow, IonButton, IonImg, IonCol]
})
export class HeaderAuthComponent  implements OnInit {

  constructor(
   private router: Router
  ) { }

  ngOnInit(

  ) {}

  goToLogin(){
    this.router.navigateByUrl('login');
  }
}
