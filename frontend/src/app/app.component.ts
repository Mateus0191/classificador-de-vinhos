import { Component } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormControl } from '@angular/forms';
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

  vinhoForm = new FormGroup({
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

  resultado: string = '';

  constructor(private http: HttpClient) {}

  classificar() {

    // 🔥 Conversão segura para número
    const dados = Object.fromEntries(
      Object.entries(this.vinhoForm.value).map(([key, value]) => [
        key,
        value !== null && value !== '' ? Number(value) : 0
      ])
    );

    this.resultado = 'Calculando qualidade...';

    this.http.post<any>('http://127.0.0.1:8000/prever/', dados)
      .subscribe({
        next: (res: any) => {
          if (res.qualidade === 1) {
            this.resultado = '🍷 Alta Qualidade (Recomendado)';
          } else {
            this.resultado = '⚠️ Baixa Qualidade (Não recomendado)';
          }
        },
        error: (err: any) => {
          console.error('Erro na requisição:', err);
          this.resultado = '❌ Erro ao conectar com a API';
        }
      });
  }
}