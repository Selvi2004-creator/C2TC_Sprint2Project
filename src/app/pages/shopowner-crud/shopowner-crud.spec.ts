import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShopownerCrud } from './shopowner-crud';

describe('ShopownerCrud', () => {
  let component: ShopownerCrud;
  let fixture: ComponentFixture<ShopownerCrud>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ShopownerCrud]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ShopownerCrud);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
