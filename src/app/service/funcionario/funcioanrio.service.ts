import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class FuncioanrioService {

  constructor(
    private router: Router,
    private http: HttpClient,
  ) { }

  getFuncionarios() {
    return this.http.get('/api/funcionarios');
  }

  getFuncionarioById(id: number) {
    return this.http.get(`/api/funcionarios/${id}`);
  }

  createFuncionario(data: any) {
    return this.http.post('/api/funcionarios', data);
  }

  updateFuncionario(id: number, data: any) {
    return this.http.put(`/api/funcionarios/${id}`, data);
  }

  deleteFuncionario(id: number) {
    return this.http.delete(`/api/funcionarios/${id}`);
  }
  goToLogin() {
    this.router.navigateByUrl('login-funcionario');
  }
}
