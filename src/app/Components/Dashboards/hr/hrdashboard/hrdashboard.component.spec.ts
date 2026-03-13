import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HrdashboardComponent } from './hrdashboard.component';

describe('HrdashboardComponent', () => {
  let component: HrdashboardComponent;
  let fixture: ComponentFixture<HrdashboardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HrdashboardComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(HrdashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
