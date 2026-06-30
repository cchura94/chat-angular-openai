import { Routes } from '@angular/router';
import { Inicio } from './inicio/inicio';
import { Chat } from './chat/chat';

export const routes: Routes = [
    { path: '', component: Inicio },
    { path: 'chat', component: Chat }
];
