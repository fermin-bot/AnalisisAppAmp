import { Component, OnInit } from '@angular/core';
import { AnalisisService } from '../../services/analisis.service';
import { FiltrosAnalisis, RegistroAnalisis, AnalisisMetrics } from '../../models/analisis.model';
import { finalize } from 'rxjs/operators';

@Component({
  selector: 'app-analisis-dashboard',
  standalone: false,
  templateUrl: './analisis-dashboard.component.html',
  styleUrls: ['./analisis-dashboard.component.scss']
})
export class AnalisisDashboardComponent implements OnInit {
  data: RegistroAnalisis[] = [];
  loading: boolean = false;
  error: string | null = null;
  
  // Catalogos
  proyectos: any[] = [];
  fabricantes: any[] = [];
  usuarios: any[] = [];

  metrics: AnalisisMetrics = {
    totalRegistros: 0,
    totalHoras: 0,
    totalValidos: 0,
    totalInvalidos: 0
  };

  constructor(private analisisService: AnalisisService) {}

  ngOnInit(): void {
    // Load catalogs
    this.loadCatalogs();
    
    // Load initial data without filters
    // this.onFiltrosChanged({});
  }

  loadCatalogs() {
    this.analisisService.getProyectos().subscribe(data => this.proyectos = data);
    this.analisisService.getFabricantes().subscribe(data => this.fabricantes = data);
    this.analisisService.getUsuarios().subscribe(data => this.usuarios = data);
  }

  onFiltrosChanged(filtros: FiltrosAnalisis) {
    console.log('Aplicando filtros:', filtros);
    this.loading = true;
    this.error = null;
    
    this.analisisService.getAnalisisData(filtros)
      .pipe(finalize(() => this.loading = false))
      .subscribe({
        next: (data) => {
          console.log(data)
          this.data = data;
          this.calculateMetrics(Object.values(data));
        },
        error: (err) => {
          console.error('Error fetching data', err);
          this.error = 'Error al cargar los datos. Por favor intente nuevamente.';
        }
      });
  }

  private calculateMetrics(data: RegistroAnalisis[]) {
    console.log(data)
    this.metrics = {
      totalRegistros: data.length,
      totalHoras: parseFloat(data.reduce((acc, curr) => acc + (curr.par_cantho || 0), 0).toFixed(2)),
      totalValidos: data.filter(d => String(d.par_valido) === 'true').length,
      totalInvalidos: data.filter(d => String(d.par_valido) !== 'true').length
    };
  }
}
