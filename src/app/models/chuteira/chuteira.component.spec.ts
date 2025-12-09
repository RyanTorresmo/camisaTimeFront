import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChuteiraComponent } from './chuteira.component';

describe('ChuteiraComponent', () => {
  let component: ChuteiraComponent;
  let fixture: ComponentFixture<ChuteiraComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ChuteiraComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ChuteiraComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
