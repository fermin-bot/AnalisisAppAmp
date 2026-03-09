import { Component, Input, ViewChild, OnChanges, SimpleChanges, AfterViewInit } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { RegistroAnalisis } from '../../models/analisis.model';

@Component({
  selector: 'app-tabla-resultados',
  standalone: false,
  templateUrl: './tabla-resultados.component.html',
  styleUrls: ['./tabla-resultados.component.scss']
})
export class TablaResultadosComponent implements OnChanges, AfterViewInit {
  @Input() data: RegistroAnalisis[] = [];
  @Input() loading: boolean = false;

  displayedColumns: string[] = [
    'par_codigo', 
    'par_codtra', 
    'par_codusu', 
    'par_codpro', 
    'par_codfab', 
    'par_diafec', 
    'par_cantho', 
    'par_valido'
  ];
  
  dataSource = new MatTableDataSource<RegistroAnalisis>([]);

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['data'] && this.data) {
      this.dataSource.data = this.data;
    }
  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }
}
