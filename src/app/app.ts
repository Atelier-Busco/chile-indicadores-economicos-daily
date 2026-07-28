import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IndicadoresDataService } from './services/indicadores-data.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans border-t-4 border-emerald-700">
      
      <!-- Top Institutional Header -->
      <header class="bg-white border-b border-slate-200 px-6 py-4 shadow-xs sticky top-0 z-20">
        <div class="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-lg bg-emerald-800 flex items-center justify-center text-white font-serif font-black text-xl shadow-xs">
              📊
            </div>
            <div>
              <div class="flex items-center gap-2">
                <h1 class="text-xl font-bold tracking-tight text-slate-900 font-serif">Indicadores Financieros de Chile</h1>
                <span class="px-2 py-0.5 rounded text-[10px] font-semibold bg-emerald-100 text-emerald-900 border border-emerald-300">
                  Banco Central
                </span>
              </div>
              <p class="text-xs text-slate-500">Valores Oficiales del Día: UF, Dólar, Euro, UTM, IPC y TPM</p>
            </div>
          </div>

          <div class="flex items-center gap-3">
            <button 
              (click)="indService.fetchIndicadoresDiarios()"
              class="px-3.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-medium shadow-xs transition-colors flex items-center gap-2">
              <span>🔄</span> Actualizar Indicadores
            </button>
          </div>
        </div>
      </header>

      <!-- Main Content Container -->
      <main class="max-w-7xl w-full mx-auto px-6 py-8 flex-1">
        
        <!-- B2B Enterprise Callout -->
        <div class="mb-8 p-4 rounded-xl bg-emerald-50/80 border border-emerald-200 text-emerald-950 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div class="flex items-start gap-3">
            <span class="text-xl">🏛️</span>
            <div>
              <h3 class="text-sm font-bold text-emerald-900">Visor Abierto de Series de Tiempo del Banco Central de Chile</h3>
              <p class="text-xs text-emerald-800/90 mt-0.5">
                Demostración pública construida con Angular 22 Zoneless. Procesa en tiempo real la API REST de Series de Tiempo ('si3.bcentral.cl').
              </p>
            </div>
          </div>
          <a href="https://github.com/Atelier-Busco" target="_blank" 
             class="whitespace-nowrap px-4 py-2 rounded-lg bg-emerald-900 hover:bg-emerald-800 text-white text-xs font-semibold shadow-xs transition-colors text-center">
            Conocer Soluciones FinTech & Motores de Conversión →
          </a>
        </div>

        <!-- Indicators Grid -->
        @if (indService.isLoading()) {
          <div class="py-20 text-center bg-white rounded-2xl border border-slate-200 shadow-xs">
            <div class="inline-block animate-spin text-2xl mb-3 text-emerald-700">⏳</div>
            <h3 class="text-base font-bold text-slate-800">Consultando API de Series de Tiempo del Banco Central...</h3>
            <p class="text-xs text-slate-500 mt-1">Obteniendo valores oficiales para la fecha actual.</p>
          </div>
        } @else {
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            @for (ind of indService.indicadores(); track ind.codigoSerie) {
              <article class="bg-white rounded-2xl border border-slate-200 shadow-xs p-6 hover:border-emerald-300 transition-all flex flex-col justify-between">
                <div>
                  <div class="flex items-center justify-between gap-2 mb-3 border-b border-slate-100 pb-3">
                    <span class="px-2.5 py-1 rounded bg-slate-100 font-mono font-bold text-[11px] text-slate-700 border border-slate-200">
                      {{ ind.codigoSerie }}
                    </span>
                    @if (ind.variacionPeriodo) {
                      <span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-900 border border-emerald-200">
                        {{ ind.variacionPeriodo }}
                      </span>
                    }
                  </div>

                  <h3 class="text-sm font-bold text-slate-600 uppercase tracking-wider mb-1">
                    {{ ind.nombre }}
                  </h3>

                  <div class="mt-3 flex items-baseline gap-1">
                    <span class="text-3xl font-black text-slate-900 font-serif">
                      {{ ind.simbolo === '$' ? (ind.valor | currency:'CLP':'symbol-narrow':'1.2-2') : (ind.valor + ' %') }}
                    </span>
                    <span class="text-xs font-semibold text-slate-400 font-mono">({{ ind.unidad }})</span>
                  </div>
                </div>

                <div class="pt-4 border-t border-slate-100 mt-6 flex items-center justify-between text-xs text-slate-500">
                  <span>Fecha valor:</span>
                  <span class="font-mono font-bold text-slate-700">{{ ind.fecha }}</span>
                </div>
              </article>
            }
          </div>
        }

      </main>

      <!-- Institutional Footer -->
      <footer class="bg-white border-t border-slate-200 py-6 px-6 mt-12 text-center text-xs text-slate-500">
        <p>
          Construido por <a href="https://github.com/Atelier-Busco" target="_blank" class="font-bold text-slate-800 hover:underline">Atelier Busco</a> — Socio Técnico Estratégico.
        </p>
        <p class="mt-1 text-slate-400">
          Fuente oficial: API de Series de Tiempo del Banco Central de Chile (<a href="https://si3.bcentral.cl" target="_blank" class="hover:underline">si3.bcentral.cl</a>).
        </p>
      </footer>

    </div>
  `
})
export class App implements OnInit {
  indService = inject(IndicadoresDataService);

  ngOnInit() {
    this.indService.fetchIndicadoresDiarios();
  }
}
