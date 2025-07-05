import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class FuncionarioService {

  constructor(
    private httpClient: HttpClient,
  ) { }

  login(data: any) {
    const body = {
      email: data.email,
      senha: data.senha,
    };
     return this.httpClient.post('http://localhost:3000/api/auth/funcionario/login', body);
  }

  rememberPassword(data: any) {
    const body = {
      email: data.email,
      cpf: data.cpf,
      tipo: data.tipo && data.tipo.trim() !== '' ? data.tipo : 'cliente',
    };
    console.log('Enviando dados para lembrar senha:', body);

    return this.httpClient.post('http://localhost:3000/api/auth/redefinir-senha-simples', body);
  }
}
