import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DPracticeComponent } from './dpractice.component';

describe('DPracticeComponent', () => {
  let component: DPracticeComponent;
  let fixture: ComponentFixture<DPracticeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DPracticeComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DPracticeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
