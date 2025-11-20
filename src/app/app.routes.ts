import { Routes } from '@angular/router';
import { Fruta } from './fruta/fruta';
import {App} from './app'
import { Card } from './card/card';

export const routes: Routes = [
    {path: '', component: Card}, // ruta principal
    {path: 'fruta', component: Fruta}
];
