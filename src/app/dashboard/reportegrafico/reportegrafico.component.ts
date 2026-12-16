import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import Chart from 'chart.js/auto';
import { AuthService } from 'src/app/services/auth.service';
@Component({
  selector: 'app-reportegrafico',
  templateUrl: './reportegrafico.component.html',
  styleUrls: ['./reportegrafico.component.css']
})
export class ReportegraficoComponent implements OnInit {
  public chart: any;
  filtros:any
  form_busqueda: FormGroup;
  reporte_agrupaciones:any
  reporte_candidatos:any
  reporte_circuitos:any
  candidatos:any
  agrupaciones:any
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
    
  }

  busqueda(){
    this.filtros = {
      id_circuito_filtro: this.form_busqueda.value.id_circuito_filtro,
      fecha_desde: this.form_busqueda.value.fecha_desde,
      fecha_hasta: this.form_busqueda.value.fecha_hasta,
      id_candidato_filtro: this.form_busqueda.value.id_candidato_filtro,
      id_agrupacion_filtro: this.form_busqueda.value.id_agrupacion_filtro,
    };
    // console.log(this.filtros)
    this.getReporteAgendasAgrupaciones(this.filtros);
    this.getReporteAgendasCandidatos(this.filtros);
    this.getReporteAgendasCircuitos(this.filtros);
    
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
      this.createChart();
    });
  }

  createChart(){
    
    var labels = this.reporte_circuitos.map(function(e:any) {
      return e.circuito;
   });
   var data = this.reporte_circuitos.map(function(e:any) {
    return e.cantidad;
 });
   console.log('circuitos', labels)
    this.chart = new Chart("MyChart", {
      type: 'polarArea', //this denotes tha type of chart
      data: {// values on X-Axis
        labels: labels, 
        datasets: [
          {
            label: "Cantidad",
            data: data,
            // data: [120,900],
            backgroundColor: ['rgb(255, 99, 132)',
            'rgb(75, 192, 192)',
            'rgb(255, 205, 86)',
            'rgb(201, 203, 207)',
            'rgb(54, 162, 235)',
            'rgb(84, 132, 265)']
          },
        ]
      },
      options: {
        aspectRatio:2.5
      }
      
    });
  }
}
