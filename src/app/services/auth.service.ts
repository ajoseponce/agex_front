import { environment } from './../../environments/environment.prod';
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
@Injectable({
  providedIn: 'root',
})
export class AuthService {
  constructor(
    // private httpService: HttpService,
    //  private router: Router,
    private HttpClient: HttpClient
  ) {}

  login(datos: any) {
    return this.HttpClient.post(environment.api + '/login', datos);
  }

  CambioPass(datos: any) {
    return this.HttpClient.post(environment.api + '/cambiopass', datos);
  }

  getCandidatos() {
    return this.HttpClient.get(environment.api + '/candidatos');
  }

  getCandidatosSeleccionados() {
    return this.HttpClient.get(environment.api + '/candidatosSeleccionados');
  }

  getCandidato(id: any) {
    return this.HttpClient.get(environment.api + '/candidato/' + id);
  }

  saveCandidatos(datos: any) {
    return this.HttpClient.post(environment.api + '/candidatos', datos);
  }

  editCandidatos(datos: any) {
    return this.HttpClient.put(environment.api + '/candidato', datos);
  }

  delCandidato(id: any) {
    return this.HttpClient.delete(environment.api + '/candidato/' + id);
  }
  //////////////////
  //////////////////
  ////////////agrupaciones////////////
  /////////////////
  //////////o//////
  getAgrupaciones() {
    return this.HttpClient.get(environment.api + '/agrupaciones');
  }

  getAgrupacion(id: any) {
    return this.HttpClient.get(environment.api + '/agrupacion/' + id);
  }

  saveAgrupaciones(datos: any) {
    return this.HttpClient.post(environment.api + '/agrupaciones', datos);
  }

  editAgrupaciones(datos: any) {
    return this.HttpClient.put(environment.api + '/agrupacion', datos);
  }

  delAgrupacion(id: any) {
    return this.HttpClient.delete(environment.api + '/agrupacion/' + id);
  }

  //////////////////
  //////////////////
  ////////////agenda////////////
  /////////////////
  //////////o//////
  getAgendas(datos: any) {
    return this.HttpClient.post(environment.api + '/buscar_agendas', datos);
  }

  getAgenda(id: any) {
    return this.HttpClient.get(environment.api + '/agenda/' + id);
  }

  anulaAgenda(id: any) {
    return this.HttpClient.get(environment.api + '/anulaagenda/' + id);
  }

  reactivarAgenda(id: any) {
    return this.HttpClient.get(environment.api + '/reactivaagenda/' + id);
  }

  avisa_candidato(id: any) {
    return this.HttpClient.get(environment.api + '/avisa_candidato/' + id);
  }

  avisa_agrupacion(id: any) {
    return this.HttpClient.get(environment.api + '/avisa_agrupacion/' + id);
  }

  eliminarCandidatoDeAgenda(id: any) {
    return this.HttpClient.delete(environment.api + '/agendas_candidatos/' + id);
  }

  saveAgendas(datos: any) {
    return this.HttpClient.post(environment.api + '/agendas', datos);
  }

  editAgendas(datos: any) {
    return this.HttpClient.put(environment.api + '/agenda', datos);
  }

  delAgenda(id: any) {
    return this.HttpClient.delete(environment.api + '/agenda/' + id);
  }

  agendaCandidatos(id: any) {
    return this.HttpClient.get(environment.api + '/agendaCandidatos/' + id);
  }

  CandidatosSinAgendaSeleccionada(id: any) {
    return this.HttpClient.get(
      environment.api + '/CandidatosSinAgendaSeleccionada/' + id
    );
  }

  candidatosenAgenda(id: any) {
    return this.HttpClient.get(environment.api + '/candidatosenAgenda/' + id);
  }

  /////////////////////////////////
  /////////////usuarios///////////
  /////////////////////////////////
  getUsuarios() {
    return this.HttpClient.get(environment.api + '/usuarios');
  }

  getUsuario(id: any) {
    return this.HttpClient.get(environment.api + '/usuario/' + id);
  }

  saveUsuarios(datos: any) {
    return this.HttpClient.post(environment.api + '/usuarios', datos);
  }

  editUsuarios(datos: any) {
    return this.HttpClient.put(environment.api + '/usuario', datos);
  }

  delUsuario(id: any) {
    return this.HttpClient.delete(environment.api + '/usuario/' + id);
  }

  ///////////////////////////////
  ////////////////reportes///////////////
  ///////////////////////////////
  getReporteAgendasAgrupaciones(datos: any) {
    return this.HttpClient.post(
      environment.api + '/reporte_agrupaciones',
      datos
    );
  }

  getReporteAgendasCandidatos(datos: any) {
    return this.HttpClient.post(environment.api + '/reporte_candidatos', datos);
  }

  getReporteAgendasCircuitos(datos: any) {
    return this.HttpClient.post(environment.api + '/reporte_circuitos', datos);
  }
}
