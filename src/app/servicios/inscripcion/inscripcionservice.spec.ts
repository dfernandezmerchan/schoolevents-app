import { TestBed } from '@angular/core/testing';
import { Inscripcionservice } from './inscripcionservice';

describe('Inscripcionservice', () => {
  let service: Inscripcionservice;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Inscripcionservice);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
