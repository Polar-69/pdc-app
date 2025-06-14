import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class DataService {
  private login: string | null = null;
  private user: any = null;
  private item: any;
  constructor() { }

  setLogin(login: string) {
    this.login = login;
  }
  getLogin(): string | null {
    return this.login;
  }
}
