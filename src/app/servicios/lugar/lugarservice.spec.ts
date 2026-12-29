import { TestBed } from '@angular/core/testing';
import { Lugarservice } from './lugarservice';

describe('Lugarservice', () => {
  let service: Lugarservice;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Lugarservice);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
