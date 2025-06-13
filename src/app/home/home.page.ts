import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { HeaderComponent } from 'src/app/component/header/header.component';
import { FooterComponent } from '../component/footer/footer.component';
import { DataService } from '../service/data/data.service';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports:  [HeaderComponent, IonicModule, FooterComponent],
})
export class HomePage implements OnInit {

  constructor(
    private dataService: DataService,
  ) {}
  ngOnInit(): void {
   console.log(localStorage);
   this.dataService.setLogin(localStorage.getItem('token') ? 'true' : 'false');

  }
}
