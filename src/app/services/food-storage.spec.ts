import { TestBed } from '@angular/core/testing';

import { FoodStorage } from './food-storage';

describe('FoodStorage', () => {
  let service: FoodStorage;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(FoodStorage);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
