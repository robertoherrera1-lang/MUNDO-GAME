import { createReducer,on } from '@ngrx/store';
import { Game } from '../models/game.model';
import { readNow,toggleFavorite } from './favorites.actions';
export interface FavoritesState { items:Game[]; recentlyRead:Game[]; }
const initialState:FavoritesState={items:[],recentlyRead:[]};
export const favoritesReducer=createReducer(initialState,
on(toggleFavorite,(s,{game})=>({...s,items:s.items.some(x=>x.id===game.id)?s.items.filter(x=>x.id!==game.id):[...s.items,game]})),
on(readNow,(s,{game})=>({...s,recentlyRead:[game,...s.recentlyRead.filter(x=>x.id!==game.id)].slice(0,10)})));