import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExportagendaComponent } from './exportagenda.component';

describe('ExportagendaComponent', () => {
  let component: ExportagendaComponent;
  let fixture: ComponentFixture<ExportagendaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ExportagendaComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ExportagendaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
