import { Routes } from '@angular/router';
import { LoginComponent } from './auth/login.component';
import { SimulacroComponent } from './components/simulacro/simulacro.component';
export const routes: Routes = [
  { path: '', component: LoginComponent },
  { path: 'login', component: LoginComponent },
  { path: 'gabriel', component: SimulacroComponent }
];
