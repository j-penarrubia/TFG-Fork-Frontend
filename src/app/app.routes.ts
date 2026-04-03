import { Routes } from '@angular/router';
import { Inicio } from './pages/inicio/inicio';
import { AppLayout } from './layouts/app-layout/app-layout';
import { Muro } from './pages/muro/muro';
import { Configuracion } from './pages/configuracion/configuracion';
import { Profesionales } from './pages/profesionales/profesionales';

export const routes: Routes = [
    { path: '', component: Inicio, data: { title: 'Inicio de Sesión' } },
    {
        path: 'app',
        component: AppLayout,
        data: { title: 'Nombre de la aplicación' },
        children: [
            { path: 'muro', component: Muro },
            { path: 'settings', component: Configuracion },
            { path: 'profesionales', component: Profesionales },
        ]
    }
];