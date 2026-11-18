/**
 * Contrato Centralizado de Servicios Profesionales y Tarifas de Synthex
 * Fuente de Verdad Canónica (SSOT): vault/Finanzas/Synthex - Catálogo de Servicios, Tarifas y Cálculo de Rentabilidades.md
 * 
 * Regula los proyectos cerrados de auditoría y pentesting, las bolsas de horas (Flex Packs),
 * los retainers mensuales DevSecOps y el soporte bajo demanda con triaje previo obligatorio.
 */

import { type Language } from '../i18n/ui';

export interface ServiceUseCase {
  id: string;
  titleKey: string;
  descKey: string;
}

export interface FixedProject {
  id: 'web_api' | 'full_stack' | 'nis2_ens';
  priceEur: number;
  includesRetesting: boolean;
  retestingDays: number;
  scopeEndpointsLimit?: number;
  useCases: ServiceUseCase[];
}

export interface FlexPack {
  id: 'starter' | 'growth' | 'enterprise';
  hours: number;
  priceEur: number;
  hourlyRateEur: number;
  validityMonths: number;
  slaHours: number;
  useCases: ServiceUseCase[];
}

export interface RetainerPlan {
  id: 'basic' | 'pro';
  hoursPerMonth: number;
  monthlyPriceEur: number;
  effectiveHourlyRateEur: number;
  maxRolloverPercent: number;
  slaHours: number;
  useCases: ServiceUseCase[];
}

export interface OnDemandConfig {
  standardHourlyRateEur: number;
  emergencyHourlyRateEur: number;
  requiresPriorTriage: boolean;
  useCases: ServiceUseCase[];
}

export interface ServicesCatalog {
  fixedProjects: FixedProject[];
  flexPacks: FlexPack[];
  retainers: RetainerPlan[];
  onDemand: OnDemandConfig;
}

export const SERVICES_CATALOG: ServicesCatalog = {
  fixedProjects: [
    {
      id: 'web_api',
      priceEur: 2400,
      includesRetesting: true,
      retestingDays: 30,
      scopeEndpointsLimit: 20,
      useCases: [
        {
          id: 'pre_launch',
          titleKey: 'services.fixed.use_cases.pre_launch_title',
          descKey: 'services.fixed.use_cases.pre_launch_desc',
        },
        {
          id: 'due_diligence',
          titleKey: 'services.fixed.use_cases.due_diligence_title',
          descKey: 'services.fixed.use_cases.due_diligence_desc',
        },
      ],
    },
    {
      id: 'full_stack',
      priceEur: 3900,
      includesRetesting: true,
      retestingDays: 30,
      scopeEndpointsLimit: 20,
      useCases: [
        {
          id: 'mobile_banking_health',
          titleKey: 'services.fixed.use_cases.mobile_banking_title',
          descKey: 'services.fixed.use_cases.mobile_banking_desc',
        },
        {
          id: 'store_publishing',
          titleKey: 'services.fixed.use_cases.store_publishing_title',
          descKey: 'services.fixed.use_cases.store_publishing_desc',
        },
      ],
    },
    {
      id: 'nis2_ens',
      priceEur: 2800,
      includesRetesting: true,
      retestingDays: 30,
      useCases: [
        {
          id: 'nis2_compliance',
          titleKey: 'services.fixed.use_cases.nis2_compliance_title',
          descKey: 'services.fixed.use_cases.nis2_compliance_desc',
        },
        {
          id: 'b2b_procurement',
          titleKey: 'services.fixed.use_cases.b2b_procurement_title',
          descKey: 'services.fixed.use_cases.b2b_procurement_desc',
        },
      ],
    },
  ],

  flexPacks: [
    {
      id: 'starter',
      hours: 20,
      priceEur: 900,
      hourlyRateEur: 45,
      validityMonths: 3,
      slaHours: 48,
      useCases: [
        {
          id: 'code_review',
          titleKey: 'services.packs.use_cases.code_review_title',
          descKey: 'services.packs.use_cases.code_review_desc',
        },
        {
          id: 'server_hardening',
          titleKey: 'services.packs.use_cases.server_hardening_title',
          descKey: 'services.packs.use_cases.server_hardening_desc',
        },
      ],
    },
    {
      id: 'growth',
      hours: 40,
      priceEur: 1700,
      hourlyRateEur: 42.5,
      validityMonths: 6,
      slaHours: 24,
      useCases: [
        {
          id: 'process_automation',
          titleKey: 'services.packs.use_cases.automation_title',
          descKey: 'services.packs.use_cases.automation_desc',
        },
        {
          id: 'api_integration',
          titleKey: 'services.packs.use_cases.api_integration_title',
          descKey: 'services.packs.use_cases.api_integration_desc',
        },
      ],
    },
    {
      id: 'enterprise',
      hours: 60,
      priceEur: 2400,
      hourlyRateEur: 40,
      validityMonths: 6,
      slaHours: 12,
      useCases: [
        {
          id: 'performance_refactor',
          titleKey: 'services.packs.use_cases.performance_title',
          descKey: 'services.packs.use_cases.performance_desc',
        },
        {
          id: 'architecture_advisory',
          titleKey: 'services.packs.use_cases.architecture_title',
          descKey: 'services.packs.use_cases.architecture_desc',
        },
      ],
    },
  ],

  retainers: [
    {
      id: 'basic',
      hoursPerMonth: 10,
      monthlyPriceEur: 450,
      effectiveHourlyRateEur: 45,
      maxRolloverPercent: 50,
      slaHours: 48,
      useCases: [
        {
          id: 'devsecops_continuous',
          titleKey: 'services.retainers.use_cases.devsecops_title',
          descKey: 'services.retainers.use_cases.devsecops_desc',
        },
        {
          id: 'dependency_audit',
          titleKey: 'services.retainers.use_cases.dependency_title',
          descKey: 'services.retainers.use_cases.dependency_desc',
        },
      ],
    },
    {
      id: 'pro',
      hoursPerMonth: 20,
      monthlyPriceEur: 800,
      effectiveHourlyRateEur: 40,
      maxRolloverPercent: 50,
      slaHours: 24,
      useCases: [
        {
          id: 'fractional_cto',
          titleKey: 'services.retainers.use_cases.fractional_cto_title',
          descKey: 'services.retainers.use_cases.fractional_cto_desc',
        },
        {
          id: 'sprint_security',
          titleKey: 'services.retainers.use_cases.sprint_security_title',
          descKey: 'services.retainers.use_cases.sprint_security_desc',
        },
      ],
    },
  ],

  onDemand: {
    standardHourlyRateEur: 50,
    emergencyHourlyRateEur: 75,
    requiresPriorTriage: true,
    useCases: [
      {
        id: 'emergency_firefighting',
        titleKey: 'services.on_demand.use_cases.emergency_title',
        descKey: 'services.on_demand.use_cases.emergency_desc',
      },
      {
        id: 'trusted_partners',
        titleKey: 'services.on_demand.use_cases.partners_title',
        descKey: 'services.on_demand.use_cases.partners_desc',
      },
      {
        id: 'surgical_diagnosis',
        titleKey: 'services.on_demand.use_cases.diagnosis_title',
        descKey: 'services.on_demand.use_cases.diagnosis_desc',
      },
    ],
  },
};

/**
 * Calcula el porcentaje de ahorro de un FlexPack respecto a la tarifa base bajo demanda (50 €/h).
 */
export function calculatePackSavings(pack: FlexPack, baseHourlyRate = 50): number {
  const normalCost = pack.hours * baseHourlyRate;
  const savings = ((normalCost - pack.priceEur) / normalCost) * 100;
  return Math.round(savings);
}

/**
 * Mapeo canónico bidireccional de rutas para el selector de idiomas dinámico.
 */
export function getLocalizedServicesRoute(currentPath: string, targetLang: Language): string {
  const normalized = currentPath.endsWith('/') ? currentPath : `${currentPath}/`;

  if (normalized.startsWith('/es/servicios/')) {
    return targetLang === 'en' ? '/en/services/' : '/es/servicios/';
  }

  if (normalized.startsWith('/en/services/')) {
    return targetLang === 'es' ? '/es/servicios/' : '/en/services/';
  }

  if (normalized.startsWith('/es/legal/') || normalized.startsWith('/en/legal/')) {
    return targetLang === 'en' ? '/en/legal/' : '/es/legal/';
  }

  return `/${targetLang}/`;
}
