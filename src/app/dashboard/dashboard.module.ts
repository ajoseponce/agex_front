import { NavbarComponent } from './navbar/navbar.component';
import { RouterModule } from '@angular/router';
import { BrowserModule } from '@angular/platform-browser';

import { NgModule,CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FooterComponent } from './footer/footer.component';

import { DashboardRoutingModule } from './dashboard-routing.module';
import { DashboardComponent } from './dashboard.component';
import { SidebarComponent } from './sidebar/sidebar.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CandidatosComponent } from './candidatos/candidatos.component';
import { AgrupacionesComponent } from './agrupaciones/agrupaciones.component';
import { AgendasComponent } from './agendas/agendas.component';
import { UsuariosComponent } from './usuarios/usuarios.component';
import { NgSelectModule } from '@ng-select/ng-select';
import { MapsViewComponent } from './maps-view/maps-view.component';
import { LoadingComponent } from './loading/loading.component';
import { ReportegeneralComponent } from './reportegeneral/reportegeneral.component';
import { ReportegraficoComponent } from './reportegrafico/reportegrafico.component';
import { ExportagendaComponent } from './exportagenda/exportagenda.component';

/**
 * Modulos
 */

@NgModule({
  declarations: [
    DashboardComponent,
    SidebarComponent,
    NavbarComponent,
    FooterComponent,
    CandidatosComponent,
    AgrupacionesComponent,
    AgendasComponent,
    UsuariosComponent,
    MapsViewComponent,
    LoadingComponent,
    ReportegeneralComponent,
    ReportegraficoComponent,
    ExportagendaComponent,
  ],
  imports: [
    CommonModule,
    DashboardRoutingModule,
    ReactiveFormsModule,
    NgSelectModule,
    FormsModule
  ],
  schemas: [ CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA ],
  exports: [],
})
export class DashboardModule {}
