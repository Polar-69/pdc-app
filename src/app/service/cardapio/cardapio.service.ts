import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CardapioService {

  constructor(
    private httpClient: HttpClient,
  ) { }

  cardapio(){
    const enterprise = 1
    return this.httpClient.get('http://localhost:3000/api/produtos/cardapio/' + enterprise);
  }

  offer(){
     const enterprise = 1
    return this.httpClient.get('http://localhost:3000/api/produtos/ofertas/' + enterprise);
  }
}
