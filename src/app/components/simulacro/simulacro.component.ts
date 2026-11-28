import { Component, ChangeDetectorRef, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpParams } from '@angular/common/http';
import { RouterLink } from '@angular/router';

@Component({ selector:'app-simulacro', standalone:true, imports:[CommonModule, FormsModule, RouterLink], templateUrl:'./simulacro.component.html', styleUrl:'./simulacro.component.css' })
export class SimulacroComponent implements OnInit {
  datos: any[] = []; estados: any[] = []; reservas: any[] = []; reporte: any[] = [];
  form: any = {}; a = ''; b = ''; mensaje = ''; error = ''; private api = typeof window === 'undefined' || window.location.hostname === 'localhost' ? 'http://localhost:8091' : '';
  constructor(private http: HttpClient, private cd: ChangeDetectorRef) {}
  ngOnInit() { this.cargar(); }
  cargarLista(url: string, destino: string) { this.http.get<any[]>(this.api + url).subscribe({ next: x => { (this as any)[destino] = x; this.cd.markForCheck(); }, error: () => { this.error='No se pudo conectar con el backend. Comprueba que esté iniciado y la base de datos esté disponible.'; this.cd.markForCheck(); } }); }
  cargar() { this.error=''; this.cargarLista('/api/util/listaReservas','reservas'); this.cargarLista('/api/util/listaEstadoEstancia','estados'); this.buscar(); this.cargarLista('/url/estancia/reporte','reporte'); }
  buscar() { let params = new HttpParams(); if(this.a) params=params.set('a',this.a); if(this.b) params=params.set('b',this.b); this.http.get<any[]>(this.api+'/url/estancia/consulta',{params}).subscribe({next:x=>{this.datos=x; this.cd.markForCheck();}, error:()=>{this.error='No se pudo consultar. Revisa el backend.'; this.cd.markForCheck();}}); }
  registrar() {
    if (!this.form.reserva || !this.form.estado) { this.error='Selecciona reserva y estado.'; return; }
    if (this.form.checkIn && this.form.checkOut && this.form.checkOut < this.form.checkIn) { this.error='El check-out no puede ser anterior al check-in.'; return; }
    const obj = {reserva:{idReserva:+this.form.reserva}, estadoEstancia:{idDataCatalogo:+this.form.estado}, checkInReal:this.form.checkIn||null, checkOutReal:this.form.checkOut||null, observaciones:this.form.observaciones||''};
    this.http.post(this.api+'/url/estancia',obj).subscribe({next:()=>{this.mensaje='Registro guardado correctamente.'; this.error=''; this.form={}; this.buscar(); this.cargarLista('/url/estancia/reporte','reporte'); this.cd.markForCheck();},error:()=>{this.error='No se pudo registrar. Comprueba los datos y la conexión.'; this.cd.markForCheck();}});
  }
  ancho(n:number) { const max=Math.max(1,...this.reporte.map(x=>Number(x[1]))); return (Number(n)/max*100)+'%'; }
}
