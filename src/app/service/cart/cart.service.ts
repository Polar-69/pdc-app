import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cart: any[] = [];

  constructor() { }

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


}
