import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BrdashboardComponent } from './brdashboard.component';

describe('BrdashboardComponent', () => {
  let component: BrdashboardComponent;
  let fixture: ComponentFixture<BrdashboardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BrdashboardComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(BrdashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
