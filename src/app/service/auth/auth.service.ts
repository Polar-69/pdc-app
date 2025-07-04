import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor(
    private httpClient: HttpClient,
    ) {
      const token = localStorage.getItem('token');
        if (token) {
          this.setLoginState(true);
        }
     }


  cadastro(data: any) {
    const body = {
      nomeCliente: data.name,
      sobrenome: data.lastname,
      cpf: data.cpf,
      telefone: data.phone,
      email: data.email,
      senha: data.password,
      Empresa_idEmpresa: 1,
    };
    return this.httpClient.post('http://localhost:3000/api/clientes', body);
  }

  login(data: any) {
    const body = {
      email: data.email,
      senha: data.password,
    };
    return this.httpClient.post('http://localhost:3000/api/auth/cliente/login', body);
  }

 private loginState = new BehaviorSubject<boolean>(false);
  loginState$ = this.loginState.asObservable();
  setLoginState(value: boolean) {
    this.loginState.next(value);
  }

  isAuthenticated(): boolean {
    // Ejemplo básico: verifica si existe un token en localStorage
    const token = localStorage.getItem('token');
    return !!token;
  }

}
