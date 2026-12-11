import { defineConfig } from 'vitest/config';

// At most 4 test workers: parallel runs must not slow the desktop of the machine they run on.
export default defineConfig({ test: { maxWorkers: 4 } });
