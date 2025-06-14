import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor(
    private httpClient: HttpClient,
    ) { }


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
    return this.httpClient.post('http://localhost:3000/api/auth/cliente/cadastro', body);
  }

  login(data: any) {
    const body = {
      email: data.email,
      senha: data.password,
    };
    return this.httpClient.post('http://localhost:3000/api/auth/cliente/login', body);
  }

  isAuthenticated(): boolean {
    const token = localStorage.getItem('token');
    return !!token; // Retorna true si hay token, false si no
  }
}
