import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonRow, IonCard, IonCardHeader, IonCol, IonImg, IonButton, IonCardContent, IonList, IonItem, IonInput, IonText, IonIcon } from '@ionic/angular/standalone';
import { HeaderAuthComponent } from 'src/app/component/header-auth/header-auth.component';
import { addIcons } from 'ionicons';
import { eye, eyeOff, logoIonic } from 'ionicons/icons';
import { ToastService } from 'src/app/service/toast/toast.service';

@Component({
  selector: 'app-singup',
  templateUrl: './singup.page.html',
  styleUrls: ['./singup.page.scss'],
  standalone: true,
  imports: [IonIcon, IonText, IonInput, IonItem, IonList, IonCardContent, IonButton, IonImg, IonCol, IonCardHeader, IonCard, IonRow, IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, HeaderAuthComponent, ReactiveFormsModule]
})
export class SingupPage implements OnInit {
  form: FormGroup;
  password: string = '';
  repeatPassword: string = '';
  showPassword: boolean = false;
  repeatShowPassword: boolean = false;
  passError: boolean = false;

  constructor(
    private fb: FormBuilder,
    private toastService: ToastService,
  ) {
    this.form = this.fb.group({
      'name': ['',Validators.required],
      "lastname": ['',Validators.required],
      'email': ['',Validators.required],
      'phone': ['',''],
      'password':['',Validators.required],
      'repeatPassword':[''],
    })
  }

  ngOnInit() {
    addIcons({eye, eyeOff })
    console.log(this.passError);
  }

  /*
  onRepeatPasswordBlur(event:any){
    this.password = this.form.get('password')?.value
    this.repeatPassword = this.form.get('repeatPassword')?.value
    if(this.password != this.repeatPassword){
      this.toastService.presentToast('As senhas não correspondem','top','danger');
      this.passError = true;
      console.log(this.passError);
      return;
    }
    this.passError = false;
  }
*/
  signup(){
    this.toastService.presentToast('Usuário cadastrado com sucesso',"top","warning");
  }
}
