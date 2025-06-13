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
      nomeUser: `${data.name} ${data.lastname}`,
      matricula: data.matricula,
      perfil: 1,
      ativo: 1,
      Empresa_idEmpresa: 1,
      senha: data.password,
    };
    return this.httpClient.post('http://localhost:3000/api/auth/cadastro', body);
  }

  login(data: any) {
    const body = {
      matricula: data.matricula,
      senha: data.password,
    };
    return this.httpClient.post('http://localhost:3000/api/auth/login', body);
  }

  isAuthenticated(): boolean {
    const token = localStorage.getItem('token');
    return !!token; // Retorna true si hay token, false si no
  }
}
