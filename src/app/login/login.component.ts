import { AuthService } from './../services/auth.service';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
// import { LoginService } from 'src/app/services/login.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
})
export class LoginComponent implements OnInit {
  loading = false;
  form: FormGroup;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private AuthService: AuthService
  ) {
    this.form = this.fb.group({
      usuario: ['', Validators.required],
      password: ['', Validators.required],
    });
  }

  ngOnInit(): void {}

  login() {
    const parametros = {
      usuario: this.form.value.usuario,
      password: this.form.value.password,
    };
    console.log(parametros)
    this.AuthService.login(parametros).subscribe((res: any) => {
        //  console.log(res.datos)
        //  return false;
      if (res.status) {
        // console.log(res.datos[0].usurio)
        // res.token
         localStorage.setItem('token', res.token);
        // localStorage.setItem('user_rol', res.user_rol);
         localStorage.setItem('id_usuario', res.datos[0].id_usuario);
         localStorage.setItem('rol', res.datos[0].rol);
         localStorage.setItem('usuario', res.datos[0].usuario);
         this.router.navigate(['/dashboard']);
      } else {
        // Swal.fire(res.msj);
      }
    });
  }
}
