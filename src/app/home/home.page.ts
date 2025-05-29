import { Component } from '@angular/core';
import { HeaderComponent } from '../component/header/header.component';
import { IonicModule } from '@ionic/angular';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports:  [HeaderComponent, IonicModule],
})
export class HomePage {
  constructor(

  ) {}

}
