import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormListDashboardComponent } from './form-list-dashboard.component';

describe('FormListDashboardComponent', () => {
  let component: FormListDashboardComponent;
  let fixture: ComponentFixture<FormListDashboardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FormListDashboardComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormListDashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
