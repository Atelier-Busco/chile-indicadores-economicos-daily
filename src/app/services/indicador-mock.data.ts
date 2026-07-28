import { IndicadorEconomico } from '../models/indicador.model';

export const MOCK_INDICADORES_DIARIOS: IndicadorEconomico[] = [
  {
    codigoSerie: "F073.UFF.PRE.Z.D",
    nombre: "Unidad de Fomento (UF)",
    simbolo: "$",
    unidad: "CLP",
    valor: 38450.25,
    fecha: "2026-07-28",
    variacionPeriodo: "+0.12%"
  },
  {
    codigoSerie: "F073.TCO.PRE.Z.D",
    nombre: "Dólar Observado",
    simbolo: "$",
    unidad: "CLP",
    valor: 942.50,
    fecha: "2026-07-28",
    variacionPeriodo: "-0.45%"
  },
  {
    codigoSerie: "F073.EUR.PRE.Z.D",
    nombre: "Euro",
    simbolo: "$",
    unidad: "CLP",
    valor: 1025.80,
    fecha: "2026-07-28",
    variacionPeriodo: "+0.30%"
  },
  {
    codigoSerie: "F073.UTM.PRE.Z.M",
    nombre: "Unidad Tributaria Mensual (UTM)",
    simbolo: "$",
    unidad: "CLP",
    valor: 66820.00,
    fecha: "2026-07-01",
    variacionPeriodo: "Julio 2026"
  },
  {
    codigoSerie: "F073.IPC.VAR.Z.m",
    nombre: "Índice de Precios al Consumidor (IPC)",
    simbolo: "%",
    unidad: "Variación Mensual",
    valor: 0.30,
    fecha: "2026-06-30",
    variacionPeriodo: "Junio 2026"
  },
  {
    codigoSerie: "F072.TPM.TPA.Z.D",
    nombre: "Tasa de Política Monetaria (TPM)",
    simbolo: "%",
    unidad: "Tasa Anual",
    valor: 5.75,
    fecha: "2026-07-28",
    variacionPeriodo: "Vigente"
  }
];
