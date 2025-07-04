import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LoginFuncionarioPage } from './login-funcionario.page';

describe('LoginFuncionarioPage', () => {
  let component: LoginFuncionarioPage;
  let fixture: ComponentFixture<LoginFuncionarioPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(LoginFuncionarioPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
