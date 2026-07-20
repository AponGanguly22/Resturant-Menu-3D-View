import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Food3dViewer } from './food3d-viewer';

describe('Food3dViewer', () => {
  let component: Food3dViewer;
  let fixture: ComponentFixture<Food3dViewer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Food3dViewer],
    }).compileComponents();

    fixture = TestBed.createComponent(Food3dViewer);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
