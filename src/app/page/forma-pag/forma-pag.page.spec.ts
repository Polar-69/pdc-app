import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormaPagPage } from './forma-pag.page';

describe('FormaPagPage', () => {
  let component: FormaPagPage;
  let fixture: ComponentFixture<FormaPagPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(FormaPagPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
