import { TestBed } from '@angular/core/testing';
import { Cursoservice } from './cursoservice';

describe('Cursoservice', () => {
  let service: Cursoservice;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Cursoservice);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
