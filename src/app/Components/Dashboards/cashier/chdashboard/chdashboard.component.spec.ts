import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChdashboardComponent } from './chdashboard.component';

describe('ChdashboardComponent', () => {
  let component: ChdashboardComponent;
  let fixture: ComponentFixture<ChdashboardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChdashboardComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ChdashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
