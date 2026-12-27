import { Component,OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { Game } from './models/game.model';
import { GameApiService } from './services/game-api.service';
import { AppSettingsService } from './services/settings.service';
import { readNow,toggleFavorite } from './store/favorites.actions';
import { FavoritesState } from './store/favorites.reducer';
@Component({selector:'ns-app',templateUrl:'./app.component.html',styleUrls:['./app.component.css'],standalone:false})
export class AppComponent implements OnInit {
games:Game[]=[]; query=''; username=''; apiUrl=''; favorites:Game[]=[]; recentlyRead:Game[]=[]; activeTab='catalogo'; loading=false; error='';
constructor(private api:GameApiService,public settings:AppSettingsService,private store:Store<{favorites:FavoritesState}>){this.username=settings.username;this.apiUrl=settings.apiUrl;this.store.select(s=>s.favorites.items).subscribe(x=>this.favorites=x);this.store.select(s=>s.favorites.recentlyRead).subscribe(x=>this.recentlyRead=x);}
ngOnInit(){this.search();}
search(){this.loading=true;this.error='';this.api.searchGames(this.query).subscribe({next:x=>{this.games=x;this.loading=false;},error:()=>{this.error='No conecta con Express. Revisa la URL del servidor o ngrok en Ajustes.';this.games=[];this.loading=false;}});}
isFavorite(g:Game){return this.favorites.some(x=>x.id===g.id);}
toggle(g:Game){this.store.dispatch(toggleFavorite({game:g}));}
read(g:Game){this.store.dispatch(readNow({game:g}));this.activeTab='recientes';}
saveSettings(){this.settings.username=this.username;this.settings.apiUrl=this.apiUrl;this.username=this.settings.username;this.apiUrl=this.settings.apiUrl;this.search();}
show(t:string){this.activeTab=t;}
}