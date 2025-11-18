import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SinginpageComponent } from './singinpage.component';

describe('SinginpageComponent', () => {
  let component: SinginpageComponent;
  let fixture: ComponentFixture<SinginpageComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SinginpageComponent]
    });
    fixture = TestBed.createComponent(SinginpageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
