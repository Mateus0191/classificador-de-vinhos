import { Component } from '@angular/core';
import { FormGroup, FormControl, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  vinhoForm: FormGroup;
  resultado: string = '';

  constructor(private http: HttpClient) {
    this.vinhoForm = new FormGroup({
      fixed_acidity: new FormControl(''),
      volatile_acidity: new FormControl(''),
      citric_acid: new FormControl(''),
      residual_sugar: new FormControl(''),
      chlorides: new FormControl(''),
      free_sulfur_dioxide: new FormControl(''),
      total_sulfur_dioxide: new FormControl(''),
      density: new FormControl(''),
      pH: new FormControl(''),
      sulphates: new FormControl(''),
      alcohol: new FormControl('')
    });
  }

  classificar() {
    const dados = this.vinhoForm.value;
    this.resultado = "Calculando qualidade...";

    this.http.post<any>('http://127.0.0.1:8000/prever/', dados)
      .subscribe({
        next: (res) => {
          // Se quiser deixar mais bonito:
          if (res.qualidade === 1) {
            this.resultado = "🍷 Vinho Bom!";
          } else {
            this.resultado = "⚠️ Vinho Comum";
          }
        },
        error: (err) => {
          console.error("Erro na API:", err);
          this.resultado = "Erro: Verifique se o backend está rodando.";
        }
      });
  }
}