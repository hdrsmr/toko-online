import { Directive, ElementRef, HostListener, forwardRef } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

@Directive({
  selector: 'input[rupiahInput]',
  standalone: true,
  providers: [
    { provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => RupiahInputDirective), multi: true }
  ]
})
export class RupiahInputDirective implements ControlValueAccessor {
  private onChange: (value: number | null) => void = () => {};
  private onTouched: () => void = () => {};

  constructor(private el: ElementRef<HTMLInputElement>) {}

  writeValue(value: number | null): void {
    const v = value == null || isNaN(value) ? '' : Number(value).toLocaleString('id-ID');
    this.el.nativeElement.value = v;
  }

  registerOnChange(fn: (value: number | null) => void): void { this.onChange = fn; }
  registerOnTouched(fn: () => void): void { this.onTouched = fn; }
  setDisabledState(isDisabled: boolean): void {
    this.el.nativeElement.disabled = isDisabled;
  }

  @HostListener('input')
  onInput(): void {
    const raw = this.el.nativeElement.value.replace(/[^\d]/g, '');
    const num = raw === '' ? null : Number(raw);
    this.onChange(num);
    if (raw !== '') {
      const formatted = Number(raw).toLocaleString('id-ID');
      if (formatted !== this.el.nativeElement.value) {
        this.el.nativeElement.value = formatted;
      }
    }
  }

  @HostListener('blur')
  onBlur(): void {
    this.onTouched();
  }
}
