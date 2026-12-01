import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TradeService } from '../../services/trade-service';
import { CommonModule } from '@angular/common';

interface TradeBase {
  ativo: 'WIN' | 'WDO' | 'INTERNACIONAL';

  data: string;

  resultado: number;

  status: 'GAIN' | 'LOSS';

  observacao: string;
}

interface WinTrade extends TradeBase {
  ativo: 'WIN';

  pontos: number;
}

interface WdoTrade extends TradeBase {
  ativo: 'WDO';

  horaEntrada: string;
  horaSaida: string;

  entrada: number | null;
  saida: number | null;

  pontos: number;
}

interface InternacionalTrade extends TradeBase {
  ativo: 'INTERNACIONAL';

  mercado: 'SP500' | 'NASDAQ' | 'OURO' | 'PETROLEO';

  valorDolar: number | null;
}

type Trade = WinTrade | WdoTrade | InternacionalTrade;

@Component({
  selector: 'app-register-trade',
  imports: [FormsModule, CommonModule],
  templateUrl: './register-trade.html',
  styleUrl: './register-trade.scss',
})
export class RegisterTrade {
  trade: Trade = this.novoTradeWin();

  constructor(private tradeService: TradeService) {}

  calcular() {
    // ===========================
    // INTERNACIONAL
    // ===========================

    if (this.trade.ativo === 'INTERNACIONAL') {
      const valor = Math.abs(Number(this.trade.valorDolar) || 0);

      this.trade.valorDolar = this.trade.status === 'GAIN' ? valor : -valor;

      this.trade.resultado = this.trade.valorDolar;

      return;
    }

    // ===========================
    // WIN
    // ===========================

    if (this.trade.ativo === 'WIN') {
      const pontos = Math.abs(Number(this.trade.pontos) || 0);

      this.trade.pontos = this.trade.status === 'GAIN' ? pontos : -pontos;

      this.trade.resultado = this.trade.pontos * 0.2;

      return;
    }

    // ===========================
    // WDO
    // ===========================

    if (this.trade.entrada == null || this.trade.saida == null) {
      return;
    }

    const pontos = this.trade.saida - this.trade.entrada;

    this.trade.pontos = pontos;

    this.trade.resultado = pontos * 10;

    this.trade.status = this.trade.resultado >= 0 ? 'GAIN' : 'LOSS';
  }

  selecionarAtivo(ativo: 'WIN' | 'WDO' | 'INTERNACIONAL') {
    if (ativo === 'WIN') {
      this.trade = this.novoTradeWin();
    } else if (ativo === 'WDO') {
      this.trade = this.novoTradeWdo();
    } else {
      this.trade = this.novoTradeInternacional();
    }
  }

  salvar() {
    this.calcular();

    this.tradeService.salvar(this.trade).subscribe({
      next: (res) => {
        console.log(res);

        alert('Trade salvo com sucesso!');

        if (this.trade.ativo === 'WIN') {
          this.trade = this.novoTradeWin();
        } else if (this.trade.ativo === 'WDO') {
          this.trade = this.novoTradeWdo();
        } else {
          this.trade = this.novoTradeInternacional();
        }
      },

      error: (err) => {
        console.error(err);
      },
    });
  }

  novoTradeWin(): WinTrade {
    return {
      ativo: 'WIN',

      data: new Date().toISOString().split('T')[0],

      pontos: 0,

      resultado: 0,

      status: 'GAIN',

      observacao: '',
    };
  }

  novoTradeWdo(): WdoTrade {
    return {
      ativo: 'WDO',

      data: new Date().toISOString().split('T')[0],

      horaEntrada: '',

      horaSaida: '',

      entrada: null,

      saida: null,

      pontos: 0,

      resultado: 0,

      status: 'GAIN',

      observacao: '',
    };
  }

  novoTradeInternacional(): InternacionalTrade {
    return {
      ativo: 'INTERNACIONAL',

      mercado: 'SP500',

      valorDolar: null,

      data: new Date().toISOString().split('T')[0],

      resultado: 0,

      status: 'GAIN',

      observacao: '',
    };
  }
}
