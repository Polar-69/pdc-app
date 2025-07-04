import { TestBed } from '@angular/core/testing';

import { FuncioanrioService } from './funcioanrio.service';

describe('FuncioanrioService', () => {
  let service: FuncioanrioService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(FuncioanrioService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
