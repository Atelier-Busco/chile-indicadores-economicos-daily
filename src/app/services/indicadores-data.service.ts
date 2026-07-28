import { Injectable, signal, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { forkJoin, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { IndicadorEconomico, BancoCentralResponse } from '../models/indicador.model';
import { environment } from '../../environments/environment';
import { MOCK_INDICADORES_DIARIOS } from './indicador-mock.data';

export interface SerieDef {
  code: string;
  name: string;
  symbol: string;
  unit: string;
}

@Injectable({
  providedIn: 'root'
})
export class IndicadoresDataService {
  private http = inject(HttpClient);

  // Core Reactive Signals
  indicadores = signal<IndicadorEconomico[]>([]);
  isLoading = signal<boolean>(false);
  lastUpdate = signal<string>(new Date().toLocaleDateString('es-CL'));

  // Series Oficiales del Banco Central de Chile
  public seriesList: SerieDef[] = [
    { code: "F073.UFF.PRE.Z.D", name: "Unidad de Fomento (UF)", symbol: "$", unit: "CLP" },
    { code: "F073.TCO.PRE.Z.D", name: "Dólar Observado", symbol: "$", unit: "CLP" },
    { code: "F073.EUR.PRE.Z.D", name: "Euro", symbol: "$", unit: "CLP" },
    { code: "F073.UTM.PRE.Z.M", name: "Unidad Tributaria Mensual (UTM)", symbol: "$", unit: "CLP" },
    { code: "F073.IPC.VAR.Z.m", name: "IPC Mensual", symbol: "%", unit: "Variación %" },
    { code: "F072.TPM.TPA.Z.D", name: "Tasa Política Monetaria (TPM)", symbol: "%", unit: "Tasa Anual" }
  ];

  fetchIndicadoresDiarios() {
    this.isLoading.set(true);

    const user = environment.bancoCentralUser;
    const pass = environment.bancoCentralPass;

    // Si las credenciales son placeholders de ejemplo, usamos el mock completo
    if (!user || user.includes('TU_USUARIO')) {
      this.indicadores.set(MOCK_INDICADORES_DIARIOS);
      this.isLoading.set(false);
      return;
    }

    // Iterar dinámicamente sobre todas las series de seriesList usando forkJoin
    const requests = this.seriesList.map(serie => {
      const url = `${environment.bancoCentralApiUrl}?user=${user}&pass=${pass}&timeseries=${serie.code}&function=GetSeries`;
      
      return this.http.get<BancoCentralResponse>(url).pipe(
        map(res => {
          if (res && res.Series && res.Series.Obs && res.Series.Obs.length > 0) {
            const lastObs = res.Series.Obs[res.Series.Obs.length - 1];
            return {
              codigoSerie: serie.code,
              nombre: serie.name,
              simbolo: serie.symbol,
              unidad: serie.unit,
              valor: parseFloat(lastObs.value),
              fecha: lastObs.indexDateString
            } as IndicadorEconomico;
          }
          // Fallback a mock si la serie individual no trae datos
          return MOCK_INDICADORES_DIARIOS.find(m => m.codigoSerie === serie.code) || null;
        }),
        catchError(() => {
          // Fallback individual si una serie falla
          return of(MOCK_INDICADORES_DIARIOS.find(m => m.codigoSerie === serie.code) || null);
        })
      );
    });

    forkJoin(requests).subscribe({
      next: (results) => {
        const validResults = results.filter((r): r is IndicadorEconomico => r !== null);
        this.indicadores.set(validResults.length > 0 ? validResults : MOCK_INDICADORES_DIARIOS);
        this.isLoading.set(false);
      },
      error: () => {
        this.indicadores.set(MOCK_INDICADORES_DIARIOS);
        this.isLoading.set(false);
      }
    });
  }
}
