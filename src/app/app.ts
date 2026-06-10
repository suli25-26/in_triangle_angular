import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';


@Component({
  selector: 'app-root',
  imports: [ReactiveFormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('triangle');

  builder = inject(FormBuilder)  

  triangleForm = this.builder.group({
    base: [''],
    height: [''],
    area: ['']
  })

  onSubmit() {
    this.startCalc()
  }
  startCalc() {
    console.log('számít...')
    const base = Number(this.triangleForm.value.base)
    const height = Number(this.triangleForm.value.height)
    const area = this.calcArea(base, height)
    // console.log(typeof base)
    this.triangleForm.get('area')?.setValue(String(area));
  }
  calcArea(base: number, height: number) {
    return base * height / 2
  }
}
