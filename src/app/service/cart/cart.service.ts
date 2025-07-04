import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cart: any[] = [];
  summary: any = {};

  constructor(private http: HttpClient) { }

   addToCart(product: any) {
    const existingProduct = this.cart.find(item => item.idProduto === product.idProduto);
    if (existingProduct) {
      existingProduct.quantity += 1; // Aumenta la cantidad si el producto ya existe
    } else {
      this.cart.push({ ...product, quantity: 1 }); // Agrega el producto con cantidad inicial de 1
    }
  }
   getCart() {
    return this.cart;
  }

  clearCart() {
    this.cart = [];
    localStorage.removeItem('cart');
  }

  saveCart(summary: any, token: any) {
  const url = 'http://localhost:3000/api/pedidos';
  const body = summary;

  console.log('Salvando pedido:', body);

  return this.http.post(url, body, {
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    }
  })
}


  loadCart() {
    const cartData = localStorage.getItem('cart');
    if (cartData) {
      this.cart = JSON.parse(cartData);
    }
  }

}
