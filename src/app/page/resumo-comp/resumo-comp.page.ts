import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonRow, IonButton, IonCol, IonRadio, IonLabel, IonItem, IonCardContent, IonCard, IonCardTitle, IonCardHeader, IonText } from '@ionic/angular/standalone';
import { HeaderComponent } from 'src/app/component/header/header.component';
import { FooterComponent } from 'src/app/component/footer/footer.component';
import {jsPDF} from 'jspdf';
import { ToastService } from 'src/app/service/toast/toast.service';
import { Router } from '@angular/router';
import { CartService } from 'src/app/service/cart/cart.service';


@Component({
  selector: 'app-resumo-comp',
  templateUrl: './resumo-comp.page.html',
  styleUrls: ['./resumo-comp.page.scss'],
  standalone: true,
  imports: [IonText, IonCardHeader, IonCardTitle, IonCard, IonCardContent, IonItem, IonLabel, IonRadio, IonCol, IonButton, IonRow, IonContent, IonHeader, IonTitle, IonToolbar, HeaderComponent, FooterComponent, CommonModule, FormsModule]
})
export class ResumoCompPage implements OnInit {
  summary:any = {};
  user: any = {}
  pagamento: any;
  total:any = 0;
  token: string = '';
  document: any;

  constructor(
    private toast: ToastService,
    private router: Router,
    private cartService: CartService,
  ) { }

  ngOnInit() {
    this.summary = JSON.parse(localStorage.getItem('cart') || '[]');
    this.pagamento = this.summary[0]?.formaPagamento;
    if (this.pagamento === 'pix') {
      this.pagamento = 1;
    }
    if( this.pagamento === 'debito') {
      this.pagamento = 3;
    }
    this.user = JSON.parse(localStorage.getItem('user') || '{}');
    this.token = localStorage.getItem('token') || '';
    this.total = this.summary.reduce((acc: number, item: any) => {
      return acc + (item.valorProd * item.quantity);
    }, 0);

    console.log('Carrinho carregado:', this.summary);
  }

async generarPdf() {
  const doc = new jsPDF();
  let currentY = 20;

  // Header con fondo
  doc.setFillColor(52, 152, 219); // azul moderno
  doc.rect(0, 0, 210, 20, 'F');
  doc.setFontSize(16);
  doc.setTextColor(255, 255, 255);
  doc.text('Resumo do Pedido', 10, 14);
  doc.text('Data: ' + new Date().toLocaleDateString(), 160, 14);

  // Loja Info
  currentY = this.addLojaInfo(doc, currentY + 20);

  // Customer info
  currentY = this.addCustomerInfo(doc, currentY);

  // Products table con estilo
  currentY = this.addProductsTableModern(doc, currentY);

  // Footer con fondo
  doc.setFillColor(46, 204, 113); // verde moderno
  doc.rect(0, 280, 210, 17, 'F');
  doc.setFontSize(14);
  doc.setTextColor(255, 255, 255);
  doc.text('Obrigado por comprar conosco!', 105, 290, { align: 'center' });

  doc.save('pedido.pdf');
  this.clearCart();
  await this.router.navigateByUrl('/home');
  this.toast.presentToast('Pedido solicitado com sucesso ✅', 'top', 'success');
}

private addProductsTableModern(doc: jsPDF, startY: number): number {
  let currentY = startY;

  // Header da tabela
  doc.setFillColor(230, 230, 230);
  doc.rect(10, currentY, 190, 10, 'F');
  doc.setTextColor(0, 0, 0);
  doc.setFontSize(12);
  doc.text('Produto', 15, currentY + 7);
  doc.text('Qtd', 100, currentY + 7);
  doc.text('Preço', 160, currentY + 7);

  currentY += 15;

  // Linhas dos produtos
  this.summary.forEach((item: any, index: number) => {
    if (index % 2 === 0) {
      doc.setFillColor(245, 245, 245); // zebra row
      doc.rect(10, currentY - 5, 190, 10, 'F');
    }
    doc.text(`${item.nomeProd}`, 15, currentY);
    doc.text(`x${item.quantity}`, 100, currentY);
    doc.text(`R$ ${item.valorProd}`, 160, currentY);
    currentY += 10;
  });

  // Total destacado
  doc.setFontSize(14);
  doc.setTextColor(52, 152, 219);
  doc.text(`Total: R$ ${this.total.toFixed(2)}`, 15, currentY + 10);
  doc.text(`Pagamento: ${this.getPaymentMethod()}`, 15, currentY + 20);

  return currentY + 30;
}


private addHeader(doc: jsPDF) {
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(18);
  doc.setTextColor(40, 40, 40);
  doc.text('Resumen del Pedido', 10, 10);
  doc.text('Data: ' + new Date().toLocaleDateString(), 140, 10);
}

private addCustomerInfo(doc: jsPDF, startY: number): number {
  doc.setFontSize(12);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(100, 100, 100);

  const customerInfo = [
    `Cliente: ${this.user.nome} ${this.user.sobrenome}`,
    `Telefone: ${this.user.telefone}`,
    `CPF: ${this.user.cpf}`
  ];

  customerInfo.forEach((info, index) => {
    doc.text(info, 10, startY + (index * 8));
  });

  const currentY = startY + (customerInfo.length * 4) + 10;
  this.addDividerLine(doc, currentY);
  return currentY + 10;
}

private addLojaInfo(doc: jsPDF, startY: number): number {
  doc.setFontSize(12);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(100, 100, 100);

  // Add store icon (simple rectangle as placeholder for logo)
  doc.setFillColor(200, 200, 200);
  doc.rect(10, startY - 2, 8, 8, 'F');

  // Add "🏪" emoji or simple text indicator for store
  doc.setFontSize(8);
  doc.text('', 12, startY + 4);

  // Reset font for store info
  doc.setFontSize(12);
  doc.setTextColor(100, 100, 100);

  const lojaInfo = [
    `Loja: PDC `,
    `Endereço: Guará I QI 8 - Guará, Brasília - DF, 71010-095`,
    `Telefone: xx xxxxxxxxx`,
    `CNPJ: 00.000.000/0001-00`
  ];

  lojaInfo.forEach((info, index) => {
    doc.text(info, 25, startY + (index * 8)); // Moved text to the right to make space for icon
  });

  const currentY = startY + (lojaInfo.length * 4) + 10;
  this.addDividerLine(doc, currentY);
  return currentY + 10;
}

private addProductsTable(doc: jsPDF, startY: number): number {
  let currentY = startY;

  doc.setTextColor(0, 0, 0);
  this.summary.forEach((item: any) => {
    doc.text(`${item.nomeProd}`, 10, currentY);
    doc.text(`x${item.quantity}`, 100, currentY);
    doc.text(`R$ ${item.valorProd}`, 150, currentY);
    currentY += 10;
  });

  this.addDividerLine(doc, currentY);
  currentY += 10;

  doc.text(`Total: R$ ${this.total.toFixed(2)}`, 90, currentY);
  doc.text(`Pagamento: ${this.getPaymentMethod()}`, 90, currentY + 8);

  return currentY + 15;
}

private addFooter(doc: jsPDF, startY: number) {
  this.addDividerLine(doc, startY);
  doc.setFontSize(16);
  doc.text('Obrigado por comprar conosco!', 105, startY + 15, { align: 'center' });
}

private addDividerLine(doc: jsPDF, y: number) {
  doc.setDrawColor(170);
  doc.line(10, y, 200, y);
}

private getPaymentMethod(): string {
  const paymentMethods: { [key: number]: string } = {
    1: 'PIX',
    3: 'Débito'
  };
  return paymentMethods[this.pagamento] || 'Não informado';
}

  clearCart(){
    this.cartService.clearCart();
  }

 buildDocument() {
   return {
    Empresa_idEmpresa: 1,
    formPgto: this.pagamento,
    cliente: this.user.id,
    produtos: this.summary.map((item: any) => ({
      Produto_idProduto: item.idProduto,
      qntItem: item.quantity,
      valorItem: parseFloat(item.valorProd)
    }))
  };
}
  saveCart() {
    this.document = this.buildDocument();
    console.log('Salvando pedido:', this.document);
    this.cartService.saveCart(this.document, this.token).subscribe({
      next: (response: any) => {
        console.log('Pedido salvo com sucesso:', response);
        this.toast.presentToast('Pedido solicitado com sucesso ✅', 'top', 'success');
        this.generarPdf();
      },
      error: (error: any) => {
        console.error('Erro ao salvar pedido:', error);
        this.toast.presentToast('Erro ao solicitar pedido ❌', 'top', 'danger');
      }
    });
  }
}
