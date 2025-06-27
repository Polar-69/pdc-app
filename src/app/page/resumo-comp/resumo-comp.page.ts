import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar } from '@ionic/angular/standalone';

@Component({
  selector: 'app-resumo-comp',
  templateUrl: './resumo-comp.page.html',
  styleUrls: ['./resumo-comp.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule]
})
export class ResumoCompPage implements OnInit {

  constructor() { }

  ngOnInit() {
  }

}
