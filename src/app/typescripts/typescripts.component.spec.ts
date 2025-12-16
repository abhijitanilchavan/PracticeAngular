import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TypescriptsComponent } from './typescripts.component';

describe('TypescriptsComponent', () => {
  let component: TypescriptsComponent;
  let fixture: ComponentFixture<TypescriptsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TypescriptsComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TypescriptsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
