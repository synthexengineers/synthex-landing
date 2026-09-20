import { defineMiddleware } from 'astro:middleware';

export const onRequest = defineMiddleware(async (context, next) => {
  const { pathname } = context.url;

  // Ignorar peticiones de recursos estáticos o ya prefijadas
  if (
    pathname.startsWith('/es') ||
    pathname.startsWith('/en') ||
    pathname.startsWith('/_astro') ||
    pathname.startsWith('/brand') ||
    pathname.includes('.')
  ) {
    return next();
  }

  return next();
});
