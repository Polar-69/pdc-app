import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ResumoCompPage } from './resumo-comp.page';

describe('ResumoCompPage', () => {
  let component: ResumoCompPage;
  let fixture: ComponentFixture<ResumoCompPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(ResumoCompPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
