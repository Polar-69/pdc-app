import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonRow, IonCol, IonButton, IonText, IonList, IonItem, IonIcon, IonCard, IonCardHeader, IonCardContent, IonInput } from '@ionic/angular/standalone';
import { HeaderAuthComponent } from 'src/app/component/header-auth/header-auth.component';
import { addIcons } from 'ionicons';
import { eye, eyeOff } from 'ionicons/icons';
import { ToastService } from 'src/app/service/toast/toast.service';
import { AuthService } from 'src/app/service/auth/auth.service';
import { Router } from '@angular/router';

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
    private fb: FormBuilder,
    private toastService: ToastService,
    private authService: AuthService,
    private router: Router,
  ) {
    addIcons({eye, eyeOff})
    this.form = fb.group({
      'email': ['', Validators.required],
      'password':['', Validators.required]
    })
   }

  ngOnInit() {
  }

  login() {
    this.authService.login(this.form.value).subscribe({
      next: (res: any) => {
        console.log('Login realizado com sucesso:', res);
        this.toastService.presentToast('Login realizado com sucesso', 'top', 'success');
        localStorage.setItem('token', res.apiToken);
        localStorage.setItem('user', JSON.stringify(res.cliente));
        this.authService.setLoginState(true); // Notifica a otros componentes
        this.router.navigateByUrl('/home');
      },
      error: (err: any) => {
        this.toastService.presentToast('Erro ao realizar login', 'top', 'danger');
        console.error(err);
      }
    });
  }
  goToLogFunc(){
    this.router.navigateByUrl('login-funcionario');
  }
  goToEsqSen(){
    this.router.navigateByUrl('esqueceu-senha');
  }
}