import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-reportegeneral',
  templateUrl: './reportegeneral.component.html',
  styleUrls: ['./reportegeneral.component.css']
})
export class ReportegeneralComponent implements OnInit {
  datos:any
  candidatos:any
  agrupaciones:any
  filtros:any
  form_busqueda: FormGroup;
  reporte_agrupaciones:any;
  reporte_agendas:any;
  reporte_candidatos:any
  reporte_circuitos:any
  constructor(
    private AuthService: AuthService,
    private fb: FormBuilder
  ) {
    this.form_busqueda = this.fb.group({
      fecha_desde: [''],
      fecha_hasta: [''],
      id_circuito_filtro: [''],
      id_candidato_filtro: [''],
      id_agrupacion_filtro: [''],
      
    });
   }
   ngOnInit(): void {
    this.busqueda();
    this.getCandidatos()
    this.getAgrupaciones()
  }
  getReporteAgendasAgrupaciones(filtros:any) {
    this.AuthService.getReporteAgendasAgrupaciones(this.filtros).subscribe((res: any) => {
      
      this.reporte_agrupaciones=res;
      
    });
  }

  getReporteAgendasCandidatos(filtros:any) {
    this.AuthService.getReporteAgendasCandidatos(this.filtros).subscribe((res: any) => {
      console.log(res)
      this.reporte_candidatos=res;
      
    });
  }

  getReporteAgendasCircuitos(filtros:any) {
    this.AuthService.getReporteAgendasCircuitos(this.filtros).subscribe((res: any) => {
      this.reporte_circuitos=res;
      
    });
  }
  getAgendas(filtros:any) {
    this.AuthService.getAgendas(filtros).subscribe((res: any) => {
      this.reporte_agendas=[]; 
      this.reporte_agendas=res;
    });
  }
  getCandidatos() {
    this.AuthService.getCandidatos().subscribe((res: any) => {
         console.log(res)
      this.candidatos=res;
    });
  }

  getAgrupaciones() {
    this.AuthService.getAgrupaciones().subscribe((res: any) => {
         console.log(res)
      this.agrupaciones=res;
    });
  }

  busqueda(){
    this.filtros = {
      id_circuito_filtro: this.form_busqueda.value.id_circuito_filtro,
      fecha_desde: this.form_busqueda.value.fecha_desde,
      fecha_hasta: this.form_busqueda.value.fecha_hasta,
      id_candidato_filtro: this.form_busqueda.value.id_candidato_filtro,
      id_agrupacion_filtro: this.form_busqueda.value.id_agrupacion_filtro,
    };
    console.log(this.filtros)
    this.getReporteAgendasAgrupaciones(this.filtros);
    this.getReporteAgendasCandidatos(this.filtros);
    this.getReporteAgendasCircuitos(this.filtros);
    this.getAgendas(this.filtros);
   
  }
}
