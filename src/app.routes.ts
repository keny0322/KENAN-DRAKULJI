import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';

export const APP_ROUTES: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'home',
  },
  {
    path: 'home',
    loadComponent: () => import('./components/home/home.component').then(c => c.HomeComponent),
    title: 'Početna | Moj Grad Zenica'
  },
  {
    path: 'kvart',
    loadComponent: () => import('./components/kvart/kvart.component').then(c => c.KvartComponent),
    title: 'Moj Kvart | Moj Grad Zenica',
    canActivate: [authGuard]
  },
  {
    path: 'firme',
    loadComponent: () => import('./components/firme-usluge/firme-usluge.component').then(c => c.FirmeUslugeComponent),
    title: 'Firme i Usluge | Moj Grad Zenica'
  },
  {
    path: 'prevoz',
    loadComponent: () => import('./components/transport/transport.component').then(c => c.TransportComponent),
    title: 'Javni Prevoz | Moj Grad Zenica'
  },
  {
    path: 'vijesti',
    loadComponent: () => import('./components/vijesti/vijesti.component').then(c => c.VijestiComponent),
    title: 'Vijesti | Moj Grad Zenica'
  },
  {
    path: 'usluge',
    loadComponent: () => import('./components/usluge/usluge.component').then(c => c.UslugeComponent),
    title: 'Gradske Usluge | Moj Grad Zenica'
  },
  {
    path: 'payment',
    loadComponent: () => import('./components/payment/payment.component').then(c => c.PaymentComponent),
    title: 'Plaćanje | Moj Grad Zenica'
  },
  {
    path: 'login',
    loadComponent: () => import('./components/login/login.component').then(c => c.LoginComponent),
    title: 'Prijava | Moj Grad Zenica'
  },
  {
    path: 'waste-calendar',
    loadComponent: () => import('./components/waste-calendar/waste-calendar.component').then(c => c.WasteCalendarComponent),
    title: 'Kalendar Odvoza | Moj Grad Zenica'
  },
  {
    path: 'parking-emergency',
    loadComponent: () => import('./components/parking-emergency/parking-emergency.component').then(c => c.ParkingEmergencyComponent),
    title: 'Parking i Hitne Službe | Moj Grad Zenica'
  },
  {
    path: '**',
    redirectTo: 'home'
  }
];
