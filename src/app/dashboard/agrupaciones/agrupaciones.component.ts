import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-agrupaciones',
  templateUrl: './agrupaciones.component.html',
  styleUrls: ['./agrupaciones.component.css']
})
export class AgrupacionesComponent implements OnInit {
  // dtOptions: DataTables.Settings = {};
  form: FormGroup;
  accion:any
  nombre:any
  referente:any
  referente_numero:any
  contacto:any
  color:any
  datos:any;
  id_agrupacion:any;
  contacto_numero:any
  constructor(
    private AuthService: AuthService,
    private fb: FormBuilder
  ) {
    this.form = this.fb.group({
      id_agrupacion: [''],
      nombre: ['', Validators.required],
      referente: ['', Validators.required],
      referente_numero: ['', Validators.required],
      contacto: ['', Validators.required],
      contacto_numero: ['', Validators.required],
      circuito: ['', Validators.required],
      color: ['', Validators.required],
      estado: ['', Validators.required],
    });
   }

  ngOnInit(): void {
    this.getAgrupaciones();
  }

  getAgrupaciones() {
    this.AuthService.getAgrupaciones().subscribe((res: any) => {
         console.log(res)
      this.datos=res;
    });
  }
  
  crear() {
    this.accion='Nuevo'
    this.form = this.fb.group({
      id_agrupacion: [''],
      nombre: ['', Validators.required],
      referente: ['', Validators.required],
      referente_numero: ['', Validators.required],
      contacto: ['', Validators.required],
      contacto_numero: ['', Validators.required],
      circuito: ['', Validators.required],
      color: ['', Validators.required],
      estado: ['', Validators.required],
    });
  }

  accion_form() {
    if(this.accion=='Nuevo'){
      this.guardar()
    }else{
      this.editar()
    }
  }


  editar() {
    const parametros = {
      nombre: this.form.value.nombre,
      referente: this.form.value.referente,
      referente_numero: this.form.value.referente_numero,
      contacto: this.form.value.contacto,
      contacto_numero: this.form.value.contacto_numero,
      color: this.form.value.color,
      id_agrupacion: this.form.value.id_agrupacion
    };
     console.log(this.form.value)
    this.AuthService.editAgrupaciones(parametros).subscribe((res: any) => {

      this.getAgrupaciones();
   });
  }

  getAgrupacion(id:any) {
    
    this.accion='Editar'
    this.AuthService.getAgrupacion(id).subscribe((res: any) => {
      console.log(res);
      if(res){
        this.form = this.fb.group({
          id_agrupacion: [res[0].id],
          nombre: [res[0].nombre],
          referente: [res[0].referente],
          referente_numero: [res[0].referente_numero],
          contacto: [res[0].contacto],
          contacto_numero: [res[0].contacto_numero],
          color: [res[0].color],
          tipo_agrupacion: [res[0].tipo_agrupacion]
        });
      }
    });
  }

  eliminar() {
    
  }

  guardar() {
    const parametros = {
      nombre: this.form.value.nombre,
      referente: this.form.value.referente,
      referente_numero: this.form.value.referente_numero,
      contacto: this.form.value.contacto,
      contacto_numero: this.form.value.contacto_numero,
      color: this.form.value.color,
      estado: 'A',
    };
    console.log(parametros)
    this.AuthService.saveAgrupaciones(parametros).subscribe((res: any) => {
      this.datos=[];   
      this.getAgrupaciones();
        
    });
  }

}
