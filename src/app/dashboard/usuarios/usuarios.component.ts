import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from 'src/app/services/auth.service';

import Swal from 'sweetalert2'
import 'sweetalert2/src/sweetalert2.scss'

@Component({
  selector: 'app-usuarios',
  templateUrl: './usuarios.component.html',
  styleUrls: ['./usuarios.component.css']
})
export class UsuariosComponent implements OnInit {
  // dtOptions: DataTables.Settings = {};
  form: FormGroup;
  accion:any
  usuario:any
  apellido_nombre:any;
  datos:any;
  id_usuario:any;
  telefono:any
  rol:any
  candidatos:any;
  agrupaciones:any;
  password:any
  des_agrupacion=true;
  des_candidato=true;
  editable: boolean = true;  
  constructor(
    private AuthService: AuthService,
    private fb: FormBuilder
  ) {
    this.form = this.fb.group({
      id_usuario: [''],
      usuario: ['', Validators.required],
      apellido_nombre: ['', Validators.required],
      telefono: [''],
      id_agrupacion: [''],
      id_candidato: [''],
      rol: ['', Validators.required],
      estado: [''],
    });
   }

  ngOnInit(): void {
    this.getUsuarios();
    this.getCandidatos();
    this.getAgrupaciones()
  }

  selecciona_rol(value:any){
    if(value.target.value==1){
      this.des_agrupacion=true;
      this.des_candidato=true;
    }else{
      if(value.target.value==2){
        this.des_agrupacion=false;
        this.des_candidato=true;
      }else{
        
        this.des_agrupacion=true;
        // this.des_candidato=false;
      }
    }
  }  

  getUsuarios() {
    this.AuthService.getUsuarios().subscribe((res: any) => {
         console.log(res)
      this.datos=res;
    });
  }

  getCandidatos() {
    this.AuthService.getCandidatos().subscribe((res: any) => {
      this.candidatos=res;
    });
  }

  getAgrupaciones() {
    this.AuthService.getAgrupaciones().subscribe((res: any) => {
      this.agrupaciones=res;
    });
  }
  crear() {
    this.accion='Nuevo'
  }

  accion_form() {
console.log('ajajajaj')
    if(this.accion=='Nuevo'){
      this.guardar()
    }else{
      this.editar()
    }
  }


  editar() {
    const parametros = {
      nombre: this.form.value.nombre,
      color: this.form.value.color,
      id_usuario: this.form.value.id_usuario
    };
    this.AuthService.editUsuarios(parametros).subscribe((res: any) => {

      this.getUsuarios();
   });
  }

  getUsuario(id:any) {
    
    this.accion='Editar'
    this.AuthService.getUsuario(id).subscribe((res: any) => {
      if(res){
        this.form = this.fb.group({
          id_usuario: [res[0].id],
          nombre: [res[0].nombre],
          color: [res[0].color],
          tipo_usuario: [res[0].tipo_usuario]
        });
      }
    });
  }

  eliminar() {
    
  }

  guardar(){
    console.log('la puta')
      const parametros = {
        usuario: this.form.value.usuario,
        apellido_nombre: this.form.value.apellido_nombre,
        id_agrupacion: this.form.value.id_agrupacion,
        id_candidato: this.form.value.id_candidato,
        telefono: this.form.value.telefono,
        rol: this.form.value.rol,
        estado: 'A',
        password: 'huelladc'
      };
      console.log(parametros)
      this.AuthService.saveUsuarios(parametros).subscribe((res: any) => {
        this.datos=[];   
        Swal.fire({
          title: 'Gracias',
          text: `El usuario se creo exitosamente!`,
          icon: 'success',
          showCancelButton: false,
          confirmButtonColor: '#3085d6',
          confirmButtonText: 'Ok'
        }).then((result) => {
          window.location.reload()
        })
          
      });
    // }
    
    
  }

}
