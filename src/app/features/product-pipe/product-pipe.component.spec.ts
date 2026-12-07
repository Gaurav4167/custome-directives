import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductPipeComponent } from './product-pipe.component';

describe('ProductPipeComponent', () => {
  let component: ProductPipeComponent;
  let fixture: ComponentFixture<ProductPipeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ProductPipeComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProductPipeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
