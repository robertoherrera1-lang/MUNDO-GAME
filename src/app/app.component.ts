import { Component, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { Game } from './models/game.model';
import { GameApiService } from './services/game-api.service';
import { AppSettingsService } from './services/settings.service';
import { playNow, toggleFavorite } from './store/favorites.actions';
import { FavoritesState } from './store/favorites.reducer';

@Component({
  selector: 'ns-app',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
  standalone: false
})
export class AppComponent implements OnInit {
  games: Game[] = [];
  query = '';
  username = '';
  apiUrl = '';
  favorites: Game[] = [];
  recentlyPlayed: Game[] = [];
  activeTab = 'catalogo';
  loading = false;
  error = '';

  constructor(
    private api: GameApiService,
    public settings: AppSettingsService,
    private store: Store<{ favorites: FavoritesState }>
  ) {
    this.username = settings.username;
    this.apiUrl = settings.apiUrl;
    this.store.select(state => state.favorites.items).subscribe(items => this.favorites = items);
    this.store.select(state => state.favorites.recentlyPlayed).subscribe(items => this.recentlyPlayed = items);
  }

  ngOnInit(): void {
    this.search();
  }

  search(): void {
    this.loading = true;
    this.error = '';
    this.api.searchGames(this.query).subscribe({
      next: games => { this.games = games; this.loading = false; },
      error: () => {
        this.error = 'No conecta con Express. Revisa la URL del servidor o Ngrok en Ajustes.';
        this.games = [];
        this.loading = false;
      }
    });
  }

  isFavorite(game: Game): boolean {
    return this.favorites.some(item => item.id === game.id);
  }

  toggle(game: Game): void {
    this.store.dispatch(toggleFavorite({ game }));
  }

  play(game: Game): void {
    this.store.dispatch(playNow({ game }));
    this.activeTab = 'jugados';
  }

  saveSettings(): void {
    this.settings.username = this.username;
    this.settings.apiUrl = this.apiUrl;
    this.username = this.settings.username;
    this.apiUrl = this.settings.apiUrl;
    this.search();
  }

  show(tab: string): void {
    this.activeTab = tab;
  }
}
