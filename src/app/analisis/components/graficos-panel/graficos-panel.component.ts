import { Component, Input, OnChanges, SimpleChanges, ViewChildren, QueryList } from '@angular/core';
import { ChartConfiguration, ChartData, ChartEvent, ChartType } from 'chart.js';
import { BaseChartDirective } from 'ng2-charts';
import { RegistroAnalisis } from '../../models/analisis.model';

@Component({
  selector: 'app-graficos-panel',
  standalone: false,
  templateUrl: './graficos-panel.component.html',
  styleUrls: ['./graficos-panel.component.scss']
})
export class GraficosPanelComponent implements OnChanges {
  @Input() data: RegistroAnalisis[] = [];
  @ViewChildren(BaseChartDirective) charts: QueryList<BaseChartDirective> | undefined;

  // Pie Chart - Valido vs Invalido vs Pendiente
  public pieChartOptions: ChartConfiguration['options'] = {
    responsive: true,
    plugins: {
      legend: {
        display: true,
        position: 'top',
      },
      title: {
          display: true,
          text: 'Estado de Registros'
      }
    }
  };
  public pieChartData: ChartData<'pie', number[], string | string[]> = {
    labels: [ 'Válido', 'Inválido', 'Pendiente' ],
    datasets: [ { 
        data: [ 0, 0, 0 ],
        backgroundColor: ['#4caf50', '#f44336', '#ff9800']
    } ]
  };
  public pieChartType: ChartType = 'pie';

  // Bar Chart - Por Proyecto
  public barChartOptions: ChartConfiguration['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      x: {},
      y: { min: 0 }
    },
    plugins: {
      legend: { display: true },
      title: { display: true, text: 'Registros por Proyecto' }
    }
  };
  public barChartType: ChartType = 'bar';
  public barChartData: ChartData<'bar'> = {
    labels: [],
    datasets: [ { data: [], label: 'Registros', backgroundColor: '#3f51b5' } ]
  };

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['data'] && this.data) {
      this.updateCharts();
    }
  }

  private updateCharts() {
    // Pie Chart Logic
    const validCount = this.data.filter(d => d.par_valido === true).length;
    const invalidCount = this.data.filter(d => d.par_valido === false).length;
    const nullCount = this.data.filter(d => d.par_valido === null).length;
    
    this.pieChartData = {
        ...this.pieChartData,
        datasets: [{
            data: [validCount, invalidCount, nullCount],
            backgroundColor: ['#4caf50', '#f44336', '#ff9800']
        }]
    };
    
    // Bar Chart Logic (Group by Project Description)
    const projectCounts: {[key: string]: number} = {};
    this.data.forEach(item => {
        const key = item.pro_descri || `Proyecto ${item.par_codpro}` || 'Sin Proyecto';
        projectCounts[key] = (projectCounts[key] || 0) + 1;
    });
    
    this.barChartData = {
        labels: Object.keys(projectCounts),
        datasets: [{
            data: Object.values(projectCounts),
            label: 'Registros',
            backgroundColor: '#3f51b5'
        }]
    };

    if (this.charts) {
        this.charts.forEach(chart => chart.update());
    }
  }
}
