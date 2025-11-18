import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VerkezComponent } from './verkez.component';

describe('VerkezComponent', () => {
  let component: VerkezComponent;
  let fixture: ComponentFixture<VerkezComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VerkezComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VerkezComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
