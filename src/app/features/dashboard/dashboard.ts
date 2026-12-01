import { ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { DashboardService } from '../../services/dashboard-service';
import { CommonModule, CurrencyPipe } from '@angular/common';
import {
  ChartConfiguration,
  ChartData,
  Chart,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  LineController,
  Filler,
  Tooltip,
} from 'chart.js';
import { BaseChartDirective } from 'ng2-charts';
import { registerLocaleData } from '@angular/common';
import localePt from '@angular/common/locales/pt';

registerLocaleData(localePt);

Chart.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  LineController,
  Filler,
  Tooltip,
);

interface DashboardCard {
  titulo: string;
  valor: string;
  classe: string;
}

interface ResumeItem {
  titulo: string;
  valor: string;
  classe?: string;
}

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule, CurrencyPipe, BaseChartDirective],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
  changeDetection: ChangeDetectionStrategy.Default,
})
export class Dashboard implements OnInit {
  periodo = 'month';
  donutBackground = '';
  cards: DashboardCard[] = [];
  operacoes: any[] = [];
  mercados = {
    WDO: {
      resultado: 0,
      percentual: 0,
    },
    WIN: {
      resultado: 0,
      percentual: 0,
    },
    INTERNACIONAL: {
      resultado: 0,
      percentual: 0,
    },
  };

  resumo: ResumeItem[] = [
    {
      titulo: 'Operações',
      valor: '0',
    },

    {
      titulo: 'Pontos',
      valor: '0',
    },

    {
      titulo: 'Win Rate',
      valor: '0%',
    },

    {
      titulo: 'Profit Factor',
      valor: '0',
    },

    {
      titulo: 'Maior Gain',
      valor: 'R$ 0',
    },

    {
      titulo: 'Maior Loss',
      valor: 'R$ 0',
      classe: 'loss',
    },
  ];

  public lineChartType: 'line' = 'line';

  public lineChartData: ChartData<'line'> = {
    labels: [],
    datasets: [
      {
        data: [],
        label: 'Lucro acumulado',
        borderColor: '#f97316',
        backgroundColor: 'rgba(249, 115, 22, 0.10)',
        pointBackgroundColor: '#f97316',
        pointBorderColor: '#f97316',
        pointRadius: 4,
        pointHoverRadius: 6,
        fill: true,
        tension: 0.35,
      },
    ],
  };

  public lineChartOptions: ChartConfiguration<'line'>['options'] = {
    responsive: true,
    maintainAspectRatio: false,

    plugins: {
      legend: {
        display: false,
      },
    },

    scales: {
      x: {
        grid: {
          display: false,
        },
      },

      y: {
        grid: {
          color: 'rgba(255, 255, 255, 0.06)',
        },
      },
    },
  };

  constructor(
    private dashboardService: DashboardService,
    private cdr: ChangeDetectorRef,
  ) {}
  ngOnInit(): void {
    this.carregarDashboard();
  }

  carregarDashboard() {
    this.dashboardService.getDashboard(this.periodo).subscribe({
      next: (res) => {
        this.operacoes = res.ultimasOperacoes;
        this.mercados = res.mercados;
        this.donutBackground = `
            conic-gradient(
              #3b82f6 0deg ${this.mercados.WDO.percentual * 3.6}deg,
              #f59e0b ${this.mercados.WDO.percentual * 3.6}deg ${(this.mercados.WDO.percentual + this.mercados.WIN.percentual) * 3.6}deg,
              #8b5cf6 ${(this.mercados.WDO.percentual + this.mercados.WIN.percentual) * 3.6}deg 360deg
            )
          `;

        this.lineChartData = {
          labels: res.grafico.map((item: any) => this.formatarDataGrafico(item.data)),

          datasets: [
            {
              data: res.grafico.map((item: any) => item.acumulado),

              label: 'Lucro acumulado',

              borderColor: '#f97316',

              backgroundColor: 'rgba(249, 115, 22, 0.10)',

              pointBackgroundColor: '#f97316',

              pointBorderColor: '#f97316',

              pointRadius: 4,

              pointHoverRadius: 6,

              fill: true,

              tension: 0.35,
            },
          ],
        };

        this.cards = [
          {
            titulo: 'LUCRO / PREJUÍZO TOTAL (DÓLAR E ÍNDICE)',
            valor: this.formatBRL(res.cards.total),
            classe: res.cards.total >= 0 ? 'green' : 'loss',
          },

          {
            titulo: 'DÓLAR (WDO)',
            valor: this.formatBRL(res.cards.wdo),
            classe: 'blue',
          },

          {
            titulo: 'ÍNDICE (WIN)',
            valor: this.formatBRL(res.cards.win),
            classe: 'orange',
          },

          {
            titulo: 'INTERNACIONAL',
            valor: this.formatUSD(res.cards.internacional),
            classe: 'purple',
          },
        ];

        this.resumo = [
          {
            titulo: 'Operações',
            valor: res.resumo.operacoes.toString(),
          },

          {
            titulo: 'Pontos',
            valor: res.resumo.pontos.toString(),
          },

          {
            titulo: 'Win Rate',
            valor: `${res.resumo.winRate.toFixed(2)}%`,
          },

          {
            titulo: 'Profit Factor',
            valor: res.resumo.profitFactor ? res.resumo.profitFactor.toFixed(2) : '0',
          },

          {
            titulo: 'Maior Gain',
            valor: this.formatBRL(res.resumo.maiorGain),
          },

          {
            titulo: 'Maior Loss',
            valor: this.formatBRL(res.resumo.maiorLoss),
            classe: 'loss',
          },
        ];
        console.log('RECEBEU API');
        this.cdr.detectChanges();
      },

      error: (err) => {
        console.error(err);
      },
    });
  }

  alterarPeriodo(periodo: string): void {
    this.periodo = periodo;
    this.carregarDashboard();
  }

  formatarDataGrafico(data: string): string {
    const [ano, mes, dia] = data.split('-');

    return `${dia}/${mes}`;
  }

  formatBRL(valor: number | null | undefined): string {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(valor ?? 0);
  }

  formatUSD(valor: number | null | undefined): string {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(valor ?? 0);
  }
}
