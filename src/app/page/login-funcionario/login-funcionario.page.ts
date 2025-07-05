import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Form, FormBuilder, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonCard } from '@ionic/angular/standalone';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { FuncionarioService } from 'src/app/service/funcionario/funcionario.service';
import { ToastService } from 'src/app/service/toast/toast.service';

@Component({
  selector: 'app-login-funcionario',
  templateUrl: './login-funcionario.page.html',
  styleUrls: ['./login-funcionario.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, IonCard, CommonModule, FormsModule, ReactiveFormsModule]
})
export class LoginFuncionarioPage implements OnInit {
  form: FormGroup
  constructor(
    private router: Router,
    private http: HttpClient,
    private funcionarioService: FuncionarioService,
    private fb: FormBuilder,
    private toastService: ToastService,
  ) {
     this.form = this.fb.group({
      email: [''],
      senha: ['']
    });
  }

  ngOnInit() {}

  login(){
    this.funcionarioService.login(this.form.value).subscribe({
      next: (response) => {
        //console.log('Login realizado com sucesso!', response);
       this.router.navigateByUrl('painel-funcionario');
      },
      error: (error) => {
        this.toastService.presentToast(error.error.message, 'top', 'danger');
        console.error('Erro ao realizar login:', error);
      }
    });
  }
  goToEsqSen(){
    this.router.navigateByUrl('esqueceu-senha');
  }
}
