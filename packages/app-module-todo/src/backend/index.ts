import type { ModuleContext } from '@wadeck-app/app-core-sdk';

export default function register(ctx: ModuleContext): void {
  ctx.registerRoute('GET', '/ping', () => ({ status: 200, body: { ok: true } }));
}
