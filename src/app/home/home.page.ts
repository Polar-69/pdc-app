import { Component } from '@angular/core';
import { HeaderComponent } from '../component/header/header.component';
import { IonicModule } from '@ionic/angular';
import { Router } from '@angular/router';
import { FooterComponent } from '../component/footer/footer.component';


@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports:  [HeaderComponent, FooterComponent, IonicModule],
})
export class HomePage {
  constructor(
    private router: Router
  ) {}

}
