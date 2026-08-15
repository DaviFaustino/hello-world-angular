import { TestBed } from '@angular/core/testing';

import { Envia } from './envia';

describe('Envia', () => {
  let service: Envia;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Envia);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
