import { describe, it, expect } from 'vitest';
import {
  SERVICES_CATALOG,
  calculatePackSavings,
  getLocalizedServicesRoute,
} from './services';
import es from '../i18n/es.json';
import en from '../i18n/en.json';

describe('SERVICES_CATALOG (SSOT de Precios y Condiciones)', () => {
  it('contiene las 4 modalidades formales del Vault', () => {
    expect(SERVICES_CATALOG.fixedProjects).toBeDefined();
    expect(SERVICES_CATALOG.flexPacks).toBeDefined();
    expect(SERVICES_CATALOG.retainers).toBeDefined();
    expect(SERVICES_CATALOG.onDemand).toBeDefined();
  });

  describe('Modalidad 1: Proyectos Cerrados (Auditorías)', () => {
    it('valida las 3 auditorías y sus precios oficiales (+ IVA)', () => {
      const { fixedProjects } = SERVICES_CATALOG;
      expect(fixedProjects.length).toBe(3);

      const [webApi, fullStack, nis2] = fixedProjects;
      expect(webApi.id).toBe('web_api');
      expect(webApi.priceEur).toBe(2400);
      expect(webApi.includesRetesting).toBe(true);
      expect(webApi.retestingDays).toBe(30);

      expect(fullStack.id).toBe('full_stack');
      expect(fullStack.priceEur).toBe(3900);
      expect(fullStack.includesRetesting).toBe(true);

      expect(nis2.id).toBe('nis2_ens');
      expect(nis2.priceEur).toBe(2800);
    });

    it('incluye casos de uso para proyectos cerrados', () => {
      const { fixedProjects } = SERVICES_CATALOG;
      fixedProjects.forEach((project) => {
        expect(project.useCases.length).toBeGreaterThan(0);
      });
    });
  });

  describe('Modalidad 2: Bolsas de Horas (Flex Packs)', () => {
    it('valida horas, precios, tarifas equivalentes y ahorros matemáticos', () => {
      const { flexPacks } = SERVICES_CATALOG;
      expect(flexPacks.length).toBe(3);

      const [starter, growth, enterprise] = flexPacks;

      // Pack Starter 20h
      expect(starter.hours).toBe(20);
      expect(starter.priceEur).toBe(900);
      expect(starter.hourlyRateEur).toBe(45);
      expect(starter.validityMonths).toBe(3);
      expect(calculatePackSavings(starter)).toBe(10); // 10% ahorro vs 50 €/h

      // Pack Growth 40h
      expect(growth.hours).toBe(40);
      expect(growth.priceEur).toBe(1700);
      expect(growth.hourlyRateEur).toBe(42.5);
      expect(growth.validityMonths).toBe(6);
      expect(calculatePackSavings(growth)).toBe(15); // 15% ahorro vs 50 €/h

      // Pack Enterprise 60h
      expect(enterprise.hours).toBe(60);
      expect(enterprise.priceEur).toBe(2400);
      expect(enterprise.hourlyRateEur).toBe(40);
      expect(enterprise.validityMonths).toBe(6);
      expect(calculatePackSavings(enterprise)).toBe(20); // 20% ahorro vs 50 €/h
    });

    it('incluye casos de uso reales de ingeniería y ciberseguridad', () => {
      const { flexPacks } = SERVICES_CATALOG;
      flexPacks.forEach((pack) => {
        expect(pack.useCases.length).toBeGreaterThan(0);
      });
    });
  });

  describe('Modalidad 3: Retainers DevSecOps', () => {
    it('valida planes mensuales y gobernanza de rollover', () => {
      const { retainers } = SERVICES_CATALOG;
      expect(retainers.length).toBe(2);

      const [basic, pro] = retainers;

      expect(basic.hoursPerMonth).toBe(10);
      expect(basic.monthlyPriceEur).toBe(450);
      expect(basic.effectiveHourlyRateEur).toBe(45);
      expect(basic.maxRolloverPercent).toBe(50);

      expect(pro.hoursPerMonth).toBe(20);
      expect(pro.monthlyPriceEur).toBe(800);
      expect(pro.effectiveHourlyRateEur).toBe(40);
      expect(pro.maxRolloverPercent).toBe(50);
    });

    it('incluye casos de uso reales para retainers', () => {
      const { retainers } = SERVICES_CATALOG;
      retainers.forEach((plan) => {
        expect(plan.useCases.length).toBeGreaterThan(0);
      });
    });
  });

  describe('Modalidad 4: Soporte Bajo Demanda', () => {
    it('valida tarifas horarias y condición obligatoria de validación previa', () => {
      const { onDemand } = SERVICES_CATALOG;
      expect(onDemand.standardHourlyRateEur).toBe(50);
      expect(onDemand.emergencyHourlyRateEur).toBe(75);
      expect(onDemand.requiresPriorTriage).toBe(true);
      expect(onDemand.useCases.length).toBeGreaterThan(0);
    });
  });
});

describe('Mapeo de Rutas Localizadas i18n', () => {
  it('resuelve correctamente la ruta alternativa preservando subrutas', () => {
    expect(getLocalizedServicesRoute('/es/servicios/', 'en')).toBe('/en/services/');
    expect(getLocalizedServicesRoute('/en/services/', 'es')).toBe('/es/servicios/');
    expect(getLocalizedServicesRoute('/es/servicios', 'en')).toBe('/en/services/');
    expect(getLocalizedServicesRoute('/en/services', 'es')).toBe('/es/servicios/');
  });

  it('resuelve la home limpia si no es una subruta de servicios', () => {
    expect(getLocalizedServicesRoute('/es/', 'en')).toBe('/en/');
    expect(getLocalizedServicesRoute('/en/', 'es')).toBe('/es/');
    expect(getLocalizedServicesRoute('/', 'en')).toBe('/en/');
  });
});

describe('Paridad 1:1 de Diccionarios i18n (es.json vs en.json)', () => {
  function checkObjectParity(objEs: any, objEn: any, currentPath = '') {
    for (const key of Object.keys(objEs)) {
      const keyPath = currentPath ? `${currentPath}.${key}` : key;
      expect(
        objEn,
        `La clave "${keyPath}" existe en es.json pero falta en en.json`
      ).toHaveProperty(key);

      if (typeof objEs[key] === 'object' && objEs[key] !== null && !Array.isArray(objEs[key])) {
        checkObjectParity(objEs[key], objEn[key], keyPath);
      } else if (typeof objEs[key] === 'string') {
        expect(objEn[key], `El valor de "${keyPath}" en en.json debe ser string no vacío`).toBeTruthy();
      }
    }
  }

  it('cuenta con la sección services en ambos diccionarios con paridad total', () => {
    const esAny = es as any;
    const enAny = en as any;

    expect(esAny.services, 'Falta la sección "services" en es.json').toBeDefined();
    expect(enAny.services, 'Falta la sección "services" en en.json').toBeDefined();

    checkObjectParity(esAny.services, enAny.services, 'services');
  });
});
