import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { Subject, debounceTime, distinctUntilChanged, takeUntil } from 'rxjs';
import katex from 'katex';
import 'katex/dist/katex.css';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit, OnDestroy {
  latexInput: string = '';
  renderedHtml: SafeHtml | string = '';
  errorMessage: string = '';
  private inputSubject = new Subject<string>();
  private destroy$ = new Subject<void>();

  constructor(private sanitizer: DomSanitizer) {
    // Test KaTeX on component initialization
    try {
      const testResult = katex.renderToString('a^2', {throwOnError: true});
      console.log('KaTeX test with a^2:', {testResult, success: true, resultLength: testResult.length});
      // Also test the summation
      const testSum = katex.renderToString('\\sum_{i=1}^{n} i = \\frac{n(n+1)}{2}', {throwOnError: true});
      console.log('KaTeX test with summation:', {testSum, success: true, resultLength: testSum.length});
    } catch (e) {
      console.error('KaTeX test failed:', e);
    }
  }

  // Helper to check if we have rendered HTML
  get hasRenderedHtml(): boolean {
    if (!this.renderedHtml) return false;
    if (typeof this.renderedHtml === 'string') return this.renderedHtml.length > 0;
    // For SafeHtml, check the internal value
    const value = (this.renderedHtml as any)?.changingThisBreaksApplicationSecurity;
    return value && value.length > 0;
  }

  ngOnInit(): void {
    // Debounce input to avoid excessive rendering
    this.inputSubject
      .pipe(
        debounceTime(300),
        distinctUntilChanged(),
        takeUntil(this.destroy$)
      )
      .subscribe(latex => {
        // #region agent log
        fetch('http://127.0.0.1:7242/ingest/6a892c14-8108-4e82-8c0a-d21deae2b535',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'app.component.ts:31',message:'Debounced value received',data:{latex:latex,latexLength:latex?.length,latexCharCodes:latex?.split('').map(c=>c.charCodeAt(0))},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'C'})}).catch(()=>{});
        // #endregion
        this.renderLatex(latex);
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  onInputChange(value: string): void {
    // #region agent log
    fetch('http://127.0.0.1:7242/ingest/6a892c14-8108-4e82-8c0a-d21deae2b535',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'app.component.ts:43',message:'onInputChange called',data:{value:value,valueLength:value?.length,valueType:typeof value,valueCharCodes:value?.split('').slice(0,20).map(c=>c.charCodeAt(0))},timestamp:Date.now(),sessionId:'debug-session',runId:'run3',hypothesisId:'A'})}).catch(()=>{});
    console.log('Input changed:', {value, length: value?.length, charCodes: value?.split('').slice(0, 10).map(c => c.charCodeAt(0))});
    // #endregion
    // Update the model directly - ngModelChange already handles the binding
    this.latexInput = value;
    this.inputSubject.next(value);
  }

  private renderLatex(latex: string): void {
    // #region agent log
    fetch('http://127.0.0.1:7242/ingest/6a892c14-8108-4e82-8c0a-d21deae2b535',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'app.component.ts:57',message:'renderLatex entry',data:{latex:latex,latexLength:latex?.length,latexJSON:JSON.stringify(latex)},timestamp:Date.now(),sessionId:'debug-session',runId:'run3',hypothesisId:'C'})}).catch(()=>{});
    console.log('renderLatex called with:', latex);
    // #endregion
    this.errorMessage = '';
    this.renderedHtml = '';

    if (!latex || latex.trim() === '') {
      // #region agent log
      fetch('http://127.0.0.1:7242/ingest/6a892c14-8108-4e82-8c0a-d21deae2b535',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'app.component.ts:64',message:'Empty input, returning early',data:{},timestamp:Date.now(),sessionId:'debug-session',runId:'run3',hypothesisId:'C'})}).catch(()=>{});
      // #endregion
      return;
    }

    // Clean the input - remove any potential issues and normalize
    const cleanedLatex = latex.trim();
    
    // #region agent log
    fetch('http://127.0.0.1:7242/ingest/6a892c14-8108-4e82-8c0a-d21deae2b535',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'app.component.ts:71',message:'Before katex.renderToString',data:{latex:cleanedLatex,latexLength:cleanedLatex.length},timestamp:Date.now(),sessionId:'debug-session',runId:'run3',hypothesisId:'B'})}).catch(()=>{});
    // #endregion
    
    try {
      // Use throwOnError: true to get proper error handling
      // For partial input during typing, we'll catch and handle gracefully
      console.log('Calling katex.renderToString with:', {
        latex: cleanedLatex,
        options: {throwOnError: true, errorColor: '#cc0000', displayMode: false, strict: false}
      });
      const rendered = katex.renderToString(cleanedLatex, {
        throwOnError: true,
        errorColor: '#cc0000',
        displayMode: false,
        strict: false
      });
      console.log('katex.renderToString returned:', {rendered, type: typeof rendered, length: rendered?.length});
      
      // #region agent log
      fetch('http://127.0.0.1:7242/ingest/6a892c14-8108-4e82-8c0a-d21deae2b535',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'app.component.ts:80',message:'katex.renderToString success',data:{renderedLength:rendered?.length,renderedPreview:rendered?.substring(0,150),renderedFull:rendered},timestamp:Date.now(),sessionId:'debug-session',runId:'run4',hypothesisId:'B'})}).catch(()=>{});
      console.log('KaTeX rendered successfully:', {
        latex: cleanedLatex, 
        renderedLength: rendered?.length, 
        renderedPreview: rendered?.substring(0, 100),
        renderedFull: rendered,
        renderedType: typeof rendered
      });
      // #endregion
      // Use bypassSecurityTrustHtml to allow KaTeX's HTML to render properly
      // KaTeX generates safe HTML, so we can trust it
      const safeHtml = this.sanitizer.bypassSecurityTrustHtml(rendered);
      console.log('SafeHtml created:', {safeHtml, safeHtmlType: typeof safeHtml, safeHtmlValue: (safeHtml as any)?.changingThisBreaksApplicationSecurity});
      this.renderedHtml = safeHtml;
      this.errorMessage = '';
    } catch (error) {
      // #region agent log
      fetch('http://127.0.0.1:7242/ingest/6a892c14-8108-4e82-8c0a-d21deae2b535',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'app.component.ts:85',message:'katex.renderToString error caught',data:{errorMessage:error instanceof Error?error.message:String(error),errorName:error instanceof Error?error.name:'unknown',latex:cleanedLatex,latexLength:cleanedLatex.length},timestamp:Date.now(),sessionId:'debug-session',runId:'run3',hypothesisId:'B'})}).catch(()=>{});
      console.error('KaTeX error:', {error: error instanceof Error ? error.message : String(error), latex: cleanedLatex});
      // #endregion
      
      // For partial input (like "a^" while typing), show nothing instead of error
      // Check if it's a likely partial input case
      const isPartialInput = this.isLikelyPartialInput(cleanedLatex, error);
      
      if (isPartialInput) {
        // #region agent log
        fetch('http://127.0.0.1:7242/ingest/6a892c14-8108-4e82-8c0a-d21deae2b535',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'app.component.ts:91',message:'Detected partial input, clearing display',data:{latex:cleanedLatex},timestamp:Date.now(),sessionId:'debug-session',runId:'run3',hypothesisId:'B'})}).catch(()=>{});
        // #endregion
        this.renderedHtml = '';
        this.errorMessage = '';
      } else {
        this.handleError(error, cleanedLatex);
      }
    }
  }

  private isLikelyPartialInput(latex: string, error: unknown): boolean {
    // Check for common partial input patterns
    if (latex.endsWith('^') || latex.endsWith('_') || latex.endsWith('\\')) {
      return true;
    }
    
    // Check if error suggests incomplete input
    if (error instanceof Error) {
      const errorMsg = error.message.toLowerCase();
      if (errorMsg.includes('unexpected end of input') || 
          errorMsg.includes('expected') && errorMsg.includes('end')) {
        // Check if it ends with operators that need operands
        if (latex.match(/[^\\][_^]$/) || latex.endsWith('{')) {
          return true;
        }
      }
    }
    
    return false;
  }

  private handleError(error: unknown, latex: string): void {
    // #region agent log
    fetch('http://127.0.0.1:7242/ingest/6a892c14-8108-4e82-8c0a-d21deae2b535',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'app.component.ts:67',message:'handleError called',data:{errorType:error instanceof Error?'Error':'unknown',errorMessage:error instanceof Error?error.message:String(error),latex:latex},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'B'})}).catch(()=>{});
    // #endregion
    if (error instanceof Error) {
      this.errorMessage = `LaTeX Error: ${error.message}`;
    } else {
      // Try to detect common LaTeX errors
      if (latex.includes('\\') && !latex.match(/\\[a-zA-Z]+/)) {
        this.errorMessage = 'Invalid LaTeX command. Commands should start with \\ followed by letters.';
      } else if (latex.includes('{') && !latex.includes('}')) {
        this.errorMessage = 'Unclosed brace {. Make sure all braces are properly closed.';
      } else if (latex.includes('}') && !latex.includes('{')) {
        this.errorMessage = 'Unmatched closing brace }.';
      } else if (latex.includes('$') || latex.includes('$$')) {
        this.errorMessage = 'Do not include $ or $$ delimiters. Just type the LaTeX expression.';
      } else {
        this.errorMessage = 'Invalid LaTeX syntax. Please check your input.';
      }
    }
  }
}
