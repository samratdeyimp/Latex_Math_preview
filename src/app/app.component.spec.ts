import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { AppComponent } from './app.component';
import { By } from '@angular/platform-browser';
import { fakeAsync, tick } from '@angular/core/testing';

describe('AppComponent', () => {
  let component: AppComponent;
  let fixture: ComponentFixture<AppComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppComponent, FormsModule]
    }).compileComponents();

    fixture = TestBed.createComponent(AppComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the app', () => {
    expect(component).toBeTruthy();
  });

  it('should have empty initial state', () => {
    expect(component.latexInput).toBe('');
    expect(component.renderedHtml).toBe('');
    expect(component.errorMessage).toBe('');
  });

  describe('Valid LaTeX Input', () => {
    it('should render simple math expression', fakeAsync(() => {
      component.onInputChange('x^2');
      tick(300);
      fixture.detectChanges();
      
      expect(component.errorMessage).toBe('');
      expect(component.renderedHtml).toContain('x');
    }));

    it('should render fractions', fakeAsync(() => {
      component.onInputChange('\\frac{a}{b}');
      tick(300);
      fixture.detectChanges();
      
      expect(component.errorMessage).toBe('');
      expect(component.renderedHtml.length).toBeGreaterThan(0);
    }));

    it('should render square roots', fakeAsync(() => {
      component.onInputChange('\\sqrt{x}');
      tick(300);
      fixture.detectChanges();
      
      expect(component.errorMessage).toBe('');
      expect(component.renderedHtml.length).toBeGreaterThan(0);
    }));

    it('should render integrals', fakeAsync(() => {
      component.onInputChange('\\int_0^\\infty e^{-x} dx');
      tick(300);
      fixture.detectChanges();
      
      expect(component.errorMessage).toBe('');
      expect(component.renderedHtml.length).toBeGreaterThan(0);
    }));

    it('should render summations', fakeAsync(() => {
      component.onInputChange('\\sum_{i=1}^{n} i');
      tick(300);
      fixture.detectChanges();
      
      expect(component.errorMessage).toBe('');
      expect(component.renderedHtml.length).toBeGreaterThan(0);
    }));

    it('should render Greek letters', fakeAsync(() => {
      component.onInputChange('\\alpha + \\beta = \\gamma');
      tick(300);
      fixture.detectChanges();
      
      expect(component.errorMessage).toBe('');
      expect(component.renderedHtml.length).toBeGreaterThan(0);
    }));

    it('should render quadratic equations', fakeAsync(() => {
      component.onInputChange('x^2 + y^2 = r^2');
      tick(300);
      fixture.detectChanges();
      
      expect(component.errorMessage).toBe('');
      expect(component.renderedHtml.length).toBeGreaterThan(0);
    }));

    it('should handle empty input', fakeAsync(() => {
      component.onInputChange('');
      tick(300);
      fixture.detectChanges();
      
      expect(component.errorMessage).toBe('');
      expect(component.renderedHtml).toBe('');
    }));

    it('should handle whitespace-only input', fakeAsync(() => {
      component.onInputChange('   ');
      tick(300);
      fixture.detectChanges();
      
      expect(component.errorMessage).toBe('');
      expect(component.renderedHtml).toBe('');
    }));
  });

  describe('Invalid LaTeX Input', () => {
    it('should handle unclosed braces', fakeAsync(() => {
      component.onInputChange('\\frac{a}{b');
      tick(300);
      fixture.detectChanges();
      
      expect(component.errorMessage.length).toBeGreaterThan(0);
    }));

    it('should handle unmatched closing braces', fakeAsync(() => {
      component.onInputChange('\\frac{a}b}');
      tick(300);
      fixture.detectChanges();
      
      expect(component.errorMessage.length).toBeGreaterThan(0);
    }));

    it('should handle invalid command syntax', fakeAsync(() => {
      component.onInputChange('\\');
      tick(300);
      fixture.detectChanges();
      
      expect(component.errorMessage.length).toBeGreaterThan(0);
    }));

    it('should handle malformed fractions', fakeAsync(() => {
      component.onInputChange('\\frac{a');
      tick(300);
      fixture.detectChanges();
      
      expect(component.errorMessage.length).toBeGreaterThan(0);
    }));

    it('should handle incomplete expressions', fakeAsync(() => {
      component.onInputChange('x^');
      tick(300);
      fixture.detectChanges();
      
      // KaTeX might handle this gracefully, but we should not crash
      expect(component).toBeTruthy();
    }));
  });

  describe('UI Interactions', () => {
    it('should update input field when typing', () => {
      const inputElement = fixture.debugElement.query(By.css('#latex-input'));
      expect(inputElement).toBeTruthy();
      
      inputElement.nativeElement.value = 'x^2';
      inputElement.nativeElement.dispatchEvent(new Event('input'));
      
      expect(component.latexInput).toBe('x^2');
    });

    it('should display placeholder when no input', () => {
      component.latexInput = '';
      component.renderedHtml = '';
      component.errorMessage = '';
      fixture.detectChanges();
      
      const placeholder = fixture.debugElement.query(By.css('.placeholder'));
      expect(placeholder).toBeTruthy();
    });

    it('should display error message when LaTeX is invalid', fakeAsync(() => {
      component.onInputChange('\\invalid{');
      tick(300);
      fixture.detectChanges();
      
      const errorElement = fixture.debugElement.query(By.css('.error-message'));
      expect(errorElement).toBeTruthy();
      expect(component.errorMessage.length).toBeGreaterThan(0);
    }));

    it('should display rendered math when valid', fakeAsync(() => {
      component.onInputChange('x^2');
      tick(300);
      fixture.detectChanges();
      
      const previewElement = fixture.debugElement.query(By.css('.math-preview'));
      expect(previewElement).toBeTruthy();
    }));
  });

  describe('Debouncing', () => {
    it('should debounce input changes', fakeAsync(() => {
      component.onInputChange('x');
      tick(100);
      expect(component.renderedHtml).toBe('');
      
      tick(200);
      fixture.detectChanges();
      expect(component.renderedHtml.length).toBeGreaterThan(0);
    }));

    it('should debounce multiple rapid changes', fakeAsync(() => {
      component.onInputChange('x');
      tick(100);
      expect(component.renderedHtml).toBe('');
      
      component.onInputChange('x^');
      tick(100);
      expect(component.renderedHtml).toBe('');
      
      component.onInputChange('x^2');
      tick(100);
      expect(component.renderedHtml).toBe('');
      
      tick(200); // Complete debounce
      fixture.detectChanges();
      
      // Should render after debounce completes
      expect(component.renderedHtml.length).toBeGreaterThan(0);
    }));
  });

  describe('Example Buttons', () => {
    it('should have example buttons in template', () => {
      const exampleButtons = fixture.debugElement.queryAll(By.css('.example-btn'));
      expect(exampleButtons.length).toBeGreaterThan(0);
    });

    it('should update input when example button is clicked', () => {
      const buttons = fixture.debugElement.queryAll(By.css('.example-btn'));
      if (buttons.length > 0) {
        buttons[0].nativeElement.click();
        fixture.detectChanges();
        
        expect(component.latexInput.length).toBeGreaterThan(0);
      }
    });
  });
});
