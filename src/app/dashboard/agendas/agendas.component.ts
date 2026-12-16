import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from 'src/app/services/auth.service';
import * as XLSX from 'xlsx';

@Component({
  selector: 'app-agendas',
  templateUrl: './agendas.component.html',
  styleUrls: ['./agendas.component.css']
})
export class AgendasComponent implements OnInit {
  // dtOptions: DataTables.Settings = {};
  selectedValues: number[] = []; // ← AGREGAR ESTA LÍNEA
  selectedValuesCandidatos: number[] = [];
  selectedValuesCandidatosFiltro: number[] = [];
  form: FormGroup;
  form_busqueda: FormGroup;
  accion:any
  filtros:any
  id_agenda:any
  tematica:any
  candidatosEnAgenda:any
  id_circuito:any
  selectedCandidatos:any
  referente_nombre:any
  referente_telefono:any
  id_candidato:any
  fecha:any
  hora:any
  id_agrupacion:any
  direccion:any
  ubicacion:any
  cantidad_personas:any
  puntualidad_candidato:any
  puntualidad_reunion:any
  tipo_reunion:any

  datos:any;
  tipo_agenda:any
  candidatos:any
  agrupaciones:any
  constructor(
    private AuthService: AuthService,
    private fb: FormBuilder
  ) {
    this.form = this.fb.group({
      id_agenda: [''],
      tematica: [''],
      id_circuito: [''],
      referente_nombre: [''],
      referente_telefono: [''],
      id_candidato: [''],
      id_agrupacion: [''],
      fecha: [''],
      hora: [''],
      direccion: [''],
      ubicacion: [''],
      cantidad_personas: [''],
      puntualidad_candidato: [''],
      puntualidad_reunion: [''],
      tipo_reunion: [''],
    });

    this.form_busqueda = this.fb.group({
      fecha_desde: [''],
      fecha_hasta: [''],
      id_circuito_filtro: [''],
      id_candidato_filtro: [''],
      id_agrupacion_filtro: [''],

    });
   }

  ngOnInit(): void {
    this.getAgendas(this.filtros);
    this.getCandidatos();
    this.getAgrupaciones()
  }

  onChange(event: any) {
    this.selectedValuesCandidatos =event
  }

  onChangeFiltro(event: any) {
    this.selectedValuesCandidatosFiltro =event
    this.busqueda()
  }


  crear() {
    this.accion='Nuevo'
    this.form = this.fb.group({
      id_agenda: [''],
      tematica: [''],
      id_circuito: [''],
      referente_nombre: [''],
      referente_telefono: [''],
      id_candidato: [''],
      id_agrupacion: [''],
      fecha: [''],
      hora: [''],
      direccion: [''],
      ubicacion: [''],
      cantidad_personas: [''],
      puntualidad_candidato: [''],
      puntualidad_reunion: [''],
      tipo_reunion: [''],
    });
  }

  accion_form() {
    if(this.accion=='Nuevo'){

      this.guardar()
    }else{
      this.editar()
    }
  }

  busqueda(){

    const idCandidatoFiltro = this.selectedValuesCandidatosFiltro.map((c:any) => c.id);
    this.filtros = {
      id_circuito_filtro: this.form_busqueda.value.id_circuito_filtro,
      fecha_desde: this.form_busqueda.value.fecha_desde,
      fecha_hasta: this.form_busqueda.value.fecha_hasta,
      id_candidato_filtro: idCandidatoFiltro,
      id_agrupacion_filtro: this.form_busqueda.value.id_agrupacion_filtro,
    };

    this.getAgendas(this.filtros);

  }
  editar() {
    const parametros = {
      tematica: this.form.value.tematica,
      id_circuito: this.form.value.id_circuito,
      tipo_reunion: this.form.value.tipo_reunion,
      referente_nombre: this.form.value.referente_nombre,
      referente_telefono: this.form.value.referente_telefono,
      id_candidato: this.selectedValuesCandidatos,
      fecha: this.form.value.fecha,
      hora: this.form.value.hora,
      id_agrupacion: this.form.value.id_agrupacion,
      direccion: this.form.value.direccion,
      ubicacion: this.form.value.ubicacion,
      id_agenda: this.form.value.id_agenda,
      cantidad_personas: this.form.value.cantidad_personas
    };

    this.AuthService.editAgendas(parametros).subscribe((res: any) => {

      this.getAgendas(this.filtros);
   });
  }

  getAgenda(id:any) {

    this.accion='Editar'
    this.AuthService.getAgenda(id).subscribe((res: any) => {

      if(res){
        this.form = this.fb.group({
          id_agenda: [res[0].id],
          tematica: [res[0].tematica],
          id_circuito: [res[0].id_circuito],
          referente_nombre: [res[0].referente_nombre],
          referente_telefono: [res[0].referente_telefono],
          id_candidato: [res[0].id_candidato],
          id_agrupacion: [res[0].id_agrupacion],
          fecha: [res[0].fecha],
          hora: [res[0].hora],
          direccion: [res[0].direccion],
          ubicacion: [res[0].ubicacion],
          cantidad_personas: [res[0].cantidad_personas],
          puntualidad_candidato: [res[0].puntualidad_candidato],
          puntualidad_reunion: [res[0].puntualidad_reunion],
          tipo_reunion: [res[0].tipo_reunion],
        });
        this.candidatos=''
         this.getCandidatosAgendas(this.form.value.id_agenda)
        this.CandidatosSinAgendaSeleccionada(this.form.value.id_agenda);
        this.candidatosenAgenda(this.form.value.id_agenda);
      }
    });
  }

  AnulaAgenda(id:any) {
    this.AuthService.anulaAgenda(id).subscribe((res: any) => {
      this.getAgendas(this.filtros);
    });
  }

  ReactivarAgenda(id:any) {
    this.AuthService.reactivarAgenda(id).subscribe((res: any) => {
      this.getAgendas(this.filtros);
    });
  }


  avisa_candidato(id:any) {
    this.AuthService.avisa_candidato(id).subscribe((res: any) => {

      this.getAgendas(this.filtros);
    });
  }


  avisa_agrupacion(id:any) {
    this.AuthService.avisa_agrupacion(id).subscribe((res: any) => {

      this.getAgendas(this.filtros);
    });
  }

eliminarCandidatoDeAgenda(id_relacion: number) {
  if (confirm('¿Estás seguro que querés eliminar este candidato de la agenda?')) {
    this.AuthService.eliminarCandidatoDeAgenda(id_relacion).subscribe(() => {
      // Volvemos a cargar los candidatos actualizados
      this.getCandidatosAgendas(this.form.value.id_agenda)
        this.CandidatosSinAgendaSeleccionada(this.form.value.id_agenda);
        this.candidatosenAgenda(this.form.value.id_agenda);
    });
  }
}
  guardar() {
    const parametros = {
      tematica: this.form.value.tematica,
      id_circuito: this.form.value.id_circuito,
      tipo_reunion: this.form.value.tipo_reunion,
      referente_nombre: this.form.value.referente_nombre,
      referente_telefono: this.form.value.referente_telefono,
      id_candidato: this.selectedValuesCandidatos,
      fecha: this.form.value.fecha,
      hora: this.form.value.hora,
      id_agrupacion: this.form.value.id_agrupacion,
      direccion: this.form.value.direccion,
      ubicacion: this.form.value.ubicacion,
      cantidad_personas: this.form.value.cantidad_personas,
      estado: 'A',
    };

    this.AuthService.saveAgendas(parametros).subscribe((res: any) => {
       this.datos=[];
       this.getAgendas(this.filtros);
    });
  }
  getAgendas(filtros:any) {
    this.AuthService.getAgendas(filtros).subscribe((res: any) => {
      this.datos=[];
      this.datos=res;
    });
  }

  getCandidatos() {
    this.selectedValuesCandidatos = [];
    this.AuthService.getCandidatos().subscribe((res: any) => {

          this.candidatos = Object.values(res);
    });
  }



  getCandidatosAgendas(id_agenda: number) {
    this.AuthService.agendaCandidatos(id_agenda).subscribe((res: any) => {
      this.selectedCandidatos = res
    });
  }

  CandidatosSinAgendaSeleccionada(id_agenda: number) {
    this.AuthService.CandidatosSinAgendaSeleccionada(id_agenda).subscribe((res: any) => {
      this.candidatos = res
    });
  }

  candidatosenAgenda(id_agenda: number) {
    this.AuthService.candidatosenAgenda(id_agenda).subscribe((res: any) => {
      this.candidatosEnAgenda = res
      console.log(this.candidatosEnAgenda)
    });
  }

  getAgrupaciones() {
    this.AuthService.getAgrupaciones().subscribe((res: any) => {

      this.agrupaciones=res;
    });
  }
  exportData(data: any[], fileName: string) {
    const ws: XLSX.WorkSheet = XLSX.utils.json_to_sheet(data);
    const wb: XLSX.WorkBook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Sheet1');
    XLSX.writeFile(wb, `${fileName}.xlsx`);
  }
}
