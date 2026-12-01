import { CommonModule, CurrencyPipe } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-operations',
  imports: [CurrencyPipe, CommonModule],
  templateUrl: './operations.html',
  styleUrl: './operations.scss',
})
export class Operations {
  trades = [
    { mercado: 'Dólar', resultado: 200, data: '27/05/2025' },
    { mercado: 'Índice', resultado: -100, data: '27/05/2025' },
    { mercado: 'Nasdaq', resultado: 350, data: '27/05/2025' },
  ];
}
