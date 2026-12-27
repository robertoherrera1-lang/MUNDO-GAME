import { createAction, props } from '@ngrx/store';
import { Game } from '../models/game.model';
export const toggleFavorite=createAction('[Favoritos] Alternar',props<{game:Game}>());
export const readNow=createAction('[Favoritos] Leer ahora',props<{game:Game}>());