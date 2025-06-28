import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AbstractControl, FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonRow, IonCard, IonCardHeader, IonCol, IonImg, IonButton, IonCardContent, IonList, IonItem, IonInput, IonText, IonIcon } from '@ionic/angular/standalone';
import { HeaderAuthComponent } from 'src/app/component/header-auth/header-auth.component';
import { addIcons } from 'ionicons';
import { eye, eyeOff, logoIonic } from 'ionicons/icons';
import { ToastService } from 'src/app/service/toast/toast.service';
import { AuthService } from 'src/app/service/auth/auth.service';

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
    private authService: AuthService,
  ) {
    this.form = this.fb.group({
      'name': ['',Validators.required],
      "lastname": ['',Validators.required],
      'email': ['',[Validators.required, Validators.email]],
      'phone': ['',Validators.required],
      'cpf': ['',Validators.required],
      'password':['',[Validators.required, Validators.minLength(8), this.validaMayuscula]],
      'repeatPassword': [''],
    })
  }

  ngOnInit() {
    addIcons({eye, eyeOff })
    console.log(this.passError);
  }

  signup(){
    this.authService.cadastro(this.form.value).subscribe({
      next: (res) => {
        this.toastService.presentToast('Cadastro realizado com sucesso!','top','success');
        this.form.reset();
      },
      error: (err) => {
        console.error(err);
        this.toastService.presentToast('Erro ao realizar cadastro. Tente novamente.','top','danger');
      }
    });
  }
  validaMayuscula(control: AbstractControl): ValidationErrors | null {
    const valor = control.value;
    if (valor && !/[A-Z]/.test(valor)) {
      return { sinMayuscula: true };
    }
    return null;
  }
  checkPassword() {
    this.passError = this.form.get('password')?.value !== this.form.get('repeatPassword')?.value;
    if (this.passError) {
      this.toastService.presentToast('As senhas não coincidem.','top','danger');
    }
  }
}
