import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonRow, IonCol, IonButton, IonText, IonList, IonItem, IonIcon, IonCard, IonCardHeader, IonCardContent, IonInput, IonRadio, IonRadioGroup, IonGrid } from '@ionic/angular/standalone';
import { HeaderAuthComponent } from 'src/app/component/header-auth/header-auth.component';
import { addIcons } from 'ionicons';
import { eye, eyeOff } from 'ionicons/icons';
import { ToastService } from 'src/app/service/toast/toast.service';
import { AuthService } from 'src/app/service/auth/auth.service';
import { Router } from '@angular/router';
import { FuncionarioService } from 'src/app/service/funcionario/funcionario.service';

@Component({
  selector: 'app-esqueceu-senha',
  templateUrl: './esqueceu-senha.page.html',
  styleUrls: ['./esqueceu-senha.page.scss'],
  standalone: true,
  imports: [IonGrid, IonRadioGroup, IonRadio, IonCardContent, IonCardHeader, IonCard, IonIcon, IonItem, IonList, IonText, IonButton, IonInput, IonCol, IonRow, IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, ReactiveFormsModule, HeaderAuthComponent]
})
export class EsqueceuSenhaPage implements OnInit {
  form: FormGroup;
  constructor(
    private fb: FormBuilder,
    private toastService: ToastService,
    private authService: AuthService,
    private router: Router,
    private funcionarioService: FuncionarioService,
  ) {
    addIcons({eye, eyeOff})
    this.form = fb.group({
      'email': [null, Validators.required],
      'cpf':[null, [Validators.required, Validators.minLength(11)]],
      'tipo': [null, Validators.required],
    })
   }

  ngOnInit() {
  }

  senha() {
    this.funcionarioService.rememberPassword(this.form.value).subscribe({
      next: (res: any) => {
        console.log('Senha enviada com sucesso:', res);
        this.toastService.presentToast('Senha enviada com sucesso', 'top', 'success');
        this.router.navigateByUrl('/home');
      },
      error: (err: any) => {
        this.toastService.presentToast(err.error.message, 'top', 'danger');
        console.error(err);
      }
    })
  }

}
