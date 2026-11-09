import { describe, it, expect } from 'vitest';
import { buildContactMailto } from './contact-mailto';

describe('buildContactMailto', () => {
  it('genera enlace mailto en español por defecto con asunto personalizado', () => {
    const url = buildContactMailto(
      {
        name: 'Elena Ramos',
        email: 'elena@empresa.com',
        organization: 'TechCorp',
        subject: 'Auditoría de Sistemas',
        context: 'Necesitamos revisar la arquitectura para certificación.',
      },
      { targetEmail: 'contacto@synthex.dev' }
    );

    expect(url).toContain('mailto:contacto@synthex.dev?subject=');
    const parsed = new URL(url);
    expect(parsed.searchParams.get('subject')).toBe('[Synthex] Auditoría de Sistemas - Elena Ramos (TechCorp)');
    const body = parsed.searchParams.get('body') || '';
    expect(body).toContain('Nombre: Elena Ramos');
    expect(body).toContain('Correo corporativo: elena@empresa.com');
    expect(body).toContain('Organización: TechCorp');
    expect(body).toContain('Detalle de la Consulta:\nNecesitamos revisar la arquitectura para certificación.');
    expect(body).toContain('Enviado desde synthex-engineers.netlify.app');
  });

  it('genera enlace mailto en inglés con etiquetas correspondientes y asunto por defecto', () => {
    const url = buildContactMailto(
      {
        name: 'John Doe',
        email: 'john@acme.com',
        organization: 'Acme Inc',
        context: 'Looking for high-precision software engineering.',
      },
      { lang: 'en', targetEmail: 'contact@synthex.dev' }
    );

    const parsed = new URL(url);
    expect(parsed.searchParams.get('subject')).toBe('[Synthex] Engineering Inquiry - John Doe (Acme Inc)');
    const body = parsed.searchParams.get('body') || '';
    expect(body).toContain('Name: John Doe');
    expect(body).toContain('Work email: john@acme.com');
    expect(body).toContain('Organization: Acme Inc');
    expect(body).toContain('Inquiry details:\nLooking for high-precision software engineering.');
    expect(body).toContain('Sent from synthex-engineers.netlify.app');
  });

  it('hace trim adecuado de los espacios en blanco', () => {
    const url = buildContactMailto({
      name: '  Ana  ',
      email: ' ana@test.com ',
      organization: '  Test Org  ',
      context: '  Detalle con espacios  ',
    });

    const parsed = new URL(url);
    expect(parsed.searchParams.get('subject')).toBe('[Synthex] Consulta de Ingeniería - Ana (Test Org)');
    const body = parsed.searchParams.get('body') || '';
    expect(body).toContain('Nombre: Ana');
  });
});
