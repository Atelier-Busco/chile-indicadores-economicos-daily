export interface IndicadorEconomico {
  codigoSerie: string;
  nombre: string;
  simbolo: string;
  unidad: string;
  valor: number;
  fecha: string;
  variacionPeriodo?: string;
}

export interface BancoCentralObsNode {
  indexDateString: string;
  value: string;
  statusCode: string;
}

export interface BancoCentralSeriesNode {
  seriesId: string;
  descripEsp: string;
  Obs: BancoCentralObsNode[];
}

export interface BancoCentralResponse {
  Codigo: number;
  Descripcion: string;
  Series: BancoCentralSeriesNode;
}
