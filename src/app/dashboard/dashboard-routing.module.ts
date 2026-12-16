import { MapsViewComponent } from './maps-view/maps-view.component';
import { UsuariosComponent } from './usuarios/usuarios.component';
import { GuardGuard } from './../services/guard.guard';
import { CandidatosComponent } from './candidatos/candidatos.component';
import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DashboardComponent } from './dashboard.component';
import { AgrupacionesComponent } from './agrupaciones/agrupaciones.component';
import { AgendasComponent } from './agendas/agendas.component';
import { ReportegeneralComponent } from './reportegeneral/reportegeneral.component';
import { ReportegraficoComponent } from './reportegrafico/reportegrafico.component';

const routes: Routes = [
  {
    path: '', component: DashboardComponent,
    children: [
      
     
    ]
  },
  { path: 'candidatos', component: CandidatosComponent, canActivate:[GuardGuard] },
  { path: 'usuarios', component: UsuariosComponent, canActivate:[GuardGuard] },
  { path: 'maps', component: MapsViewComponent, canActivate:[GuardGuard] },
  { path: 'reportegral', component: ReportegeneralComponent, canActivate:[GuardGuard] },
  { path: 'reportegrafico', component: ReportegraficoComponent, canActivate:[GuardGuard] },
  { path: 'agrupaciones', component: AgrupacionesComponent, canActivate:[GuardGuard] },
  { path: 'agendas', component: AgendasComponent, canActivate:[GuardGuard] },
  { path: 'agendas/:tipo_reunion', component: AgendasComponent, canActivate:[GuardGuard] },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
  schemas: [
    CUSTOM_ELEMENTS_SCHEMA
  ],
})
export class DashboardRoutingModule { }
