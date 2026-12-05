/** Service keys map to messages `services.items.<key>` (title, problem, value). */
export const serviceKeys = ['custom', 'fullstack', 'erp', 'pos', 'ecommerce', 'mobile', 'api', 'automation', 'maintenance'] as const;
export type ServiceKey = (typeof serviceKeys)[number];
