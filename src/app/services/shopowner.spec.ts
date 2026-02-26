import { TestBed } from '@angular/core/testing';

import { Shopowner } from './shopowner';

describe('Shopowner', () => {
  let service: Shopowner;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Shopowner);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
