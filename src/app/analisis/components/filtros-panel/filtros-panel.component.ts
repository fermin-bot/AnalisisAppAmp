import { Component, EventEmitter, Output, OnInit, Input } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { FiltrosAnalisis } from '../../models/analisis.model';

@Component({
  selector: 'app-filtros-panel',
  standalone: false,
  templateUrl: './filtros-panel.component.html',
  styleUrls: ['./filtros-panel.component.scss']
})
export class FiltrosPanelComponent implements OnInit {
  @Input() proyectos: any[] = [];
  @Input() fabricantes: any[] = [];
  @Input() usuarios: any[] = [];
  @Output() filtrosChanged = new EventEmitter<FiltrosAnalisis>();
  
  filtrosForm: FormGroup;

  constructor(private fb: FormBuilder) {
    // Initialize form with empty values
    this.filtrosForm = this.fb.group({
      fechaDesde: [null],
      fechaHasta: [null],
      par_codtra: [''],
      par_codusu: [''],
      par_codpro: [''],
      par_codfab: [''],
      par_valido: [''] // 'true', 'false', or ''
    });
  }

  ngOnInit(): void {
  }

  aplicarFiltros() {
    const rawValue = this.filtrosForm.value;
    
    // Process dates to string if they are Date objects (Material Datepicker)
    const processed: FiltrosAnalisis = {
      ...rawValue,
      fechaDesde: rawValue.fechaDesde ? this.formatDate(rawValue.fechaDesde) : undefined,
      fechaHasta: rawValue.fechaHasta ? this.formatDate(rawValue.fechaHasta) : undefined,
      // Handle PrimeNG p-select objects {codigo, nombre}
      par_codpro: rawValue.par_codpro?.codigo || '',
      par_codfab: rawValue.par_codfab?.codigo || '',
      par_codusu: rawValue.par_codusu?.codigo || '',
      par_codtra: rawValue.par_codtra?.codigo || ''
    };

    this.filtrosChanged.emit(processed);
  }

  limpiarFiltros() {
    this.filtrosForm.reset();
    this.filtrosChanged.emit({});
  }

  private formatDate(date: Date): string {
    if (!date) return '';
    const d = new Date(date);
    let month = '' + (d.getMonth() + 1);
    let day = '' + d.getDate();
    const year = d.getFullYear();

    if (month.length < 2) month = '0' + month;
    if (day.length < 2) day = '0' + day;

    return [year, month, day].join('-');
  }
}
