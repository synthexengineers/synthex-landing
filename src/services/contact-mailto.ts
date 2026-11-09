/**
 * Servicio desacoplado para la generación tipada y sanitizada de enlaces mailto:
 * del formulario de contacto institucional.
 * Cumple con SRP al aislar la construcción del mensaje y la internacionalización
 * de los eventos del DOM.
 */

export interface ContactFormData {
  name: string;
  email: string;
  organization: string;
  subject?: string;
  context: string;
}

export interface BuildMailtoOptions {
  lang?: 'es' | 'en';
  targetEmail?: string;
}

export function buildContactMailto(
  data: ContactFormData,
  options: BuildMailtoOptions = {}
): string {
  const lang = options.lang || 'es';
  const targetEmail = options.targetEmail || 'synthexengineers@gmail.com';

  const isEn = lang === 'en';
  const defaultSubject = isEn ? 'Engineering Inquiry' : 'Consulta de Ingeniería';
  const subject = (data.subject && data.subject.trim()) || defaultSubject;

  const lblName = isEn ? 'Name' : 'Nombre';
  const lblEmail = isEn ? 'Work email' : 'Correo corporativo';
  const lblOrg = isEn ? 'Organization' : 'Organización';
  const lblDetails = isEn ? 'Inquiry details' : 'Detalle de la Consulta';
  const lblSentFrom = isEn ? 'Sent from synthex-engineers.netlify.app' : 'Enviado desde synthex-engineers.netlify.app';

  const name = data.name.trim();
  const email = data.email.trim();
  const org = data.organization.trim();
  const context = data.context.trim();

  const formattedSubject = `[Synthex] ${subject} - ${name} (${org})`;
  const formattedBody = `${lblName}: ${name}\n${lblEmail}: ${email}\n${lblOrg}: ${org}\n\n${lblDetails}:\n${context}\n\n---\n${lblSentFrom}`;

  return `mailto:${targetEmail}?subject=${encodeURIComponent(formattedSubject)}&body=${encodeURIComponent(formattedBody)}`;
}
