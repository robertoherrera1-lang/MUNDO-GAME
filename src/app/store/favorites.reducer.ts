import { createReducer, on } from '@ngrx/store';
import { Game } from '../models/game.model';
import { playNow, toggleFavorite } from './favorites.actions';

export interface FavoritesState {
  items: Game[];
  recentlyPlayed: Game[];
}

const initialState: FavoritesState = { items: [], recentlyPlayed: [] };

export const favoritesReducer = createReducer(
  initialState,
  on(toggleFavorite, (state, { game }) => ({
    ...state,
    items: state.items.some(item => item.id === game.id)
      ? state.items.filter(item => item.id !== game.id)
      : [...state.items, game]
  })),
  on(playNow, (state, { game }) => ({
    ...state,
    recentlyPlayed: [game, ...state.recentlyPlayed.filter(item => item.id !== game.id)].slice(0, 10)
  }))
);
