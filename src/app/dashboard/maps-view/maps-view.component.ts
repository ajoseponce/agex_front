import { AuthService } from './../../services/auth.service';
import { Map, Marker } from 'mapbox-gl';
import { AfterViewInit, Component, ElementRef, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { map } from 'rxjs';

@Component({
  selector: 'app-maps-view',
  templateUrl: './maps-view.component.html',
  styleUrls: ['./maps-view.component.css']
})
export class MapsViewComponent implements AfterViewInit {
// @ViewChild('div-map')
// mapDivElement?: ElementRef
datos:any
candidatos:any
agrupaciones:any
filtros:any
form_busqueda: FormGroup;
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

  ngAfterViewInit(): void {

    const map = new Map({
      container: 'div-map', // container ID
      style: 'mapbox://styles/mapbox/streets-v12', // style URL
      center: [-55.938381, -27.436621], // starting position [lng, lat]
      zoom: 11, // starting zoom
      })
      

      // new Marker({
      //   color:'orange'
      // }).setLngLat([-55.8929942, -27.3570255])
      // .addTo(map)
  
      // this.AuthService.getAgendas(this.filtros).subscribe((res: any) => {
      //   this.datos=res;
      //   for (let value of this.datos) {
      //       var arregloDeTerminos = value.ubicacion.split(',');
          
      //      console.log('ubicacion->',arregloDeTerminos[0]);
      //      new Marker({
      //        color:'orange'
      //      }).setLngLat([arregloDeTerminos[1], arregloDeTerminos[0]])
      //      .addTo(map)
      //     }
      // });

      
  }
  ngOnInit(): void {
    //Called after the constructor, initializing input properties, and the first call to ngOnChanges.
    //Add 'implements OnInit' to the class.
    this.getAgendas(this.filtros)
    this.getCandidatos()
    this.getAgrupaciones()

  }
  
   getAgendas(filtros:any) {
    this.AuthService.getAgendas(this.filtros).subscribe((res: any) => {
      this.datos=res;
      const map = new Map({
        container: 'div-map', // container ID
        style: 'mapbox://styles/mapbox/streets-v12', // style URL
        center: [-55.938381, -27.436621], // starting position [lng, lat]
        zoom: 11, // starting zoom
        })
        for (let value of this.datos) {
          if(value.ubicacion){
            var arregloDeTerminos = value.ubicacion.split(',');
        
            console.log('ubicacion->',arregloDeTerminos[0]);
            new Marker({
              color:'orange'
            }).setLngLat([arregloDeTerminos[1], arregloDeTerminos[0]])
            .addTo(map)
          }
          
        }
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
    this.getAgendas(this.filtros);
   
  }
}
