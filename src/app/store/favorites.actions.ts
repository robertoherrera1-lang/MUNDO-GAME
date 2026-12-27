import { createAction, props } from '@ngrx/store';
import { Game } from '../models/game.model';

export const toggleFavorite = createAction('[Favoritos] Alternar', props<{ game: Game }>());
export const playNow = createAction('[Videojuegos] Jugar ahora', props<{ game: Game }>());
