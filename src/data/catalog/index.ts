import type { Drug } from '../../types/drug';
import { ANTIBIOTICOS_ORALES } from './antibioticosOrales';
import { ANTIBIOTICOS_PARENTERALES } from './antibioticosParenterales';
import { ANALGESICOS_ANTIPIRETICOS } from './analgesicosAntipireticos';
import { CORTICOIDES } from './corticoides';
import { RESPIRATORIO_ALERGIA } from './respiratorioAlergia';
import { DIGESTIVO_ANTIEMETICOS } from './digestivoAntiemeticos';
import { NEUROLOGIA_URGENCIAS } from './neurologiaUrgencias';
import { ANTIFUNGICOS_ANTIVIRALES_ANTIPARASITARIOS } from './antifungicosAntiviralesAntiparasitarios';
import { CARDIO_HEMATOLOGIA_ENDOCRINO } from './cardioHematologiaEndocrino';
import { OTROS_PEDIATRIA } from './otrosPediatria';

/**
 * CATÁLOGO INICIAL MODULAR DE PEDIATRÍA (ESPAÑA) — AP + Urgencias/Planta.
 * ---------------------------------------------------------------------
 * ⚠ TODOS LOS REGISTROS ESTÁN MARCADOS `revisado: false`.
 * Deben auditarse frente a Pediamécum / ficha técnica vigente (CIMA-AEMPS)
 * antes de su uso clínico.
 */
export const SEED_CATALOG: Drug[] = [
  ...ANTIBIOTICOS_ORALES,
  ...ANTIBIOTICOS_PARENTERALES,
  ...ANALGESICOS_ANTIPIRETICOS,
  ...CORTICOIDES,
  ...RESPIRATORIO_ALERGIA,
  ...DIGESTIVO_ANTIEMETICOS,
  ...NEUROLOGIA_URGENCIAS,
  ...ANTIFUNGICOS_ANTIVIRALES_ANTIPARASITARIOS,
  ...CARDIO_HEMATOLOGIA_ENDOCRINO,
  ...OTROS_PEDIATRIA
];
