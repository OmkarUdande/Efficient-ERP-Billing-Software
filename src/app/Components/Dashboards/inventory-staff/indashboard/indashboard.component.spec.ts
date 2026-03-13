import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IndashboardComponent } from './indashboard.component';

describe('IndashboardComponent', () => {
  let component: IndashboardComponent;
  let fixture: ComponentFixture<IndashboardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IndashboardComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(IndashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
