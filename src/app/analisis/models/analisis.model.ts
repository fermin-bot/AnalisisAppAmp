export interface Usuario {
  activo: boolean;
  cod_empresa: string;
  contrasena_partes: string;
  Email: string;
  Nombre: string;
  permisos_partes: number;
  Apellidos: string;
  codigo: number;
  tabla: string;
  permisos_empresas: number;
}

export interface RegistroAnalisis {
  par_codigo: number | string;
  par_codtra: number | string;
  par_codusu: number | string;
  par_codpro: number | string;
  par_codfab: number | string;
  par_feccre: string;
  par_diafec: string; // Used for date filtering
  par_cantho: number;
  par_coment: string | null;
  par_valido: boolean | null;
  prc_descri?: string;
  fab_descri?: string;
  pro_descri?: string;
  usuario?: Usuario;
}

export interface FiltrosAnalisis {
  fechaDesde?: string; // YYYY-MM-DD
  fechaHasta?: string; // YYYY-MM-DD
  par_codtra?: string;
  par_codusu?: string;
  par_codpro?: string;
  par_codfab?: string;
  par_valido?: string | boolean;
}

export interface AnalisisMetrics {
  totalRegistros: number;
  totalHoras: number;
  totalValidos: number;
  totalInvalidos: number;
}
