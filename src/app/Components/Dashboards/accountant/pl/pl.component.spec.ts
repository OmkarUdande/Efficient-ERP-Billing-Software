import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PlComponent } from './pl.component';

describe('PlComponent', () => {
  let component: PlComponent;
  let fixture: ComponentFixture<PlComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PlComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(PlComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
