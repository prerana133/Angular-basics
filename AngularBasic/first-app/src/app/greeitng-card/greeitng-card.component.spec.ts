import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GreeitngCardComponent } from './greeitng-card.component';

describe('GreeitngCardComponent', () => {
  let component: GreeitngCardComponent;
  let fixture: ComponentFixture<GreeitngCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GreeitngCardComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GreeitngCardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
