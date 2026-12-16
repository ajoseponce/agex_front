import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css']
})
export class SidebarComponent implements OnInit {
  nombre_usuario = localStorage.getItem('usuario');
  rol = localStorage.getItem('rol');
  constructor( private router: Router) { }

  ngOnInit(): void {
    console.log('el rol es ',this.rol)
  }

  
}
