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

    // Cambiar fuente y tamaño
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(18);
    doc.setTextColor(40, 40, 40);
    doc.text('Resumen del Pedido', 10, 10);
    doc.text('Data: ' + new Date().toLocaleDateString(), 140, 10);


    // Subtítulo
    doc.setFontSize(12);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(100, 100, 100);

    let currentY = 20; // Posição inicial para as informações do cliente

    doc.text(`Client: ${this.user.nome} ${this.user.sobrenome}`, 10, currentY);
    currentY += 8;
    doc.text(`Phone: ${this.user.telefone}`, 10, currentY);
    currentY += 7;
    doc.text(`CPF: ${this.user.cpf}`, 10, currentY);
    currentY += 10; // Espaço extra antes da linha

    // Linha divisória dinâmica
    doc.setDrawColor(170);
    doc.line(10, currentY, 200, currentY);
    currentY += 10; // Espaço após a linha

    // Tabla de productos (simulada con texto)
    this.summary.forEach((item: any) => {
      doc.setTextColor(0, 0, 0);
      doc.text(`${item.nomeProd}`, 10, currentY);
      doc.text(`x${item.quantity}`, 100, currentY);
      doc.text(`R$ ${item.valorProd}`, 150, currentY);
      currentY += 10;
    });
    doc.line(10, currentY, 200, currentY);
    currentY += 10;

    doc.text(`Total: `, 90, currentY);
    currentY += 8;
    doc.text(`Pagamento: ${this.pagamento}`, 90, currentY);
    currentY += 7;
    doc.line(10, currentY, 200, currentY);
    currentY += 10;
    doc.setFontSize(25);
    doc.text('Obrigado por comprar conosco!', 35, currentY);
    doc.save('pedido.pdf');
    this.clearCart(); // Limpa o carrinho após gerar o PDF
    await this.router.navigateByUrl('/home');
    this.toast.presentToast('Pedido solicitado com sucesso ✅', 'top', 'success');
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
