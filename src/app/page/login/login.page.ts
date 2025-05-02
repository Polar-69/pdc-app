import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonRow, IonCol, IonButton, IonText, IonList, IonItem, IonIcon, IonCard, IonCardHeader, IonCardContent, IonInput } from '@ionic/angular/standalone';
import { HeaderAuthComponent } from 'src/app/component/header-auth/header-auth.component';
import { addIcons } from 'ionicons';
import { eye, eyeOff } from 'ionicons/icons';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: true,
  imports: [IonCardContent, IonCardHeader, IonCard, IonIcon, IonItem, IonList, IonText, IonButton, IonInput, IonCol, IonRow, IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, ReactiveFormsModule, HeaderAuthComponent]
})
export class LoginPage implements OnInit {
  form: FormGroup;
  password: string = '';
  repeatPassword: string = '';
  passShow: boolean = false;
  repeatPassShow: boolean = false;
  constructor(
    private fb: FormBuilder
  ) {
    addIcons({eye, eyeOff})
    this.form = fb.group({
      'email': ['', Validators.required],
      'password':['', Validators.required]
    })
   }

  ngOnInit() {
  }

}
