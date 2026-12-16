import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-candidatos',
  templateUrl: './candidatos.component.html',
  styleUrls: ['./candidatos.component.css']
})
export class CandidatosComponent implements OnInit {
  // dtOptions: DataTables.Settings = {};
  form: FormGroup;
  accion:any
  nombre:any
  color:any
  datos:any;
  id_candidato:any;
  tipo_candidato:any
  constructor(
    private AuthService: AuthService,
    private fb: FormBuilder
  ) {
    this.form = this.fb.group({
      id_candidato: [''],
      nombre: ['', Validators.required],
      color: ['', Validators.required],
      tipo_candidato: ['', Validators.required],
      estado: ['', Validators.required],
    });
   }

  ngOnInit(): void {
    this.getCandidatos();
  }

  getCandidatos() {
    this.AuthService.getCandidatos().subscribe((res: any) => {
         console.log(res)
      this.datos=res;
    });
  }
  
  crear() {
    this.accion='Nuevo'
    this.form = this.fb.group({
      id_candidato: [''],
      nombre: ['', Validators.required],
      color: ['', Validators.required],
      tipo_candidato: ['', Validators.required],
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
      color: this.form.value.color,
      tipo_candidato: this.form.value.tipo_candidato,
      id_candidato: this.form.value.id_candidato
    };
    // console.log(this.form.value)
    this.AuthService.editCandidatos(parametros).subscribe((res: any) => {

      this.getCandidatos();
   });
  }

  getCandidato(id:any) {
    
    this.accion='Editar'
    this.AuthService.getCandidato(id).subscribe((res: any) => {
      console.log(res);
      if(res){
        this.form = this.fb.group({
          id_candidato: [res[0].id],
          nombre: [res[0].nombre],
          color: [res[0].color],
          tipo_candidato: [res[0].tipo_candidato]
        });
      }
    });
  }

  eliminar() {
    
  }

  guardar() {
    const parametros = {
      nombre: this.form.value.nombre,
      color: this.form.value.color,
      tipo_candidato: this.form.value.tipo_candidato,
      estado: 'A',
    };
    console.log(parametros)
    this.AuthService.saveCandidatos(parametros).subscribe((res: any) => {
      this.datos=[];   
      this.getCandidatos();
        
    });
  }

}
