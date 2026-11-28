import { chmod, mkdir, mkdtemp, rm } from 'fs/promises';
import { tmpdir } from 'os';
import { join } from 'path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';

import { bootstrapCacheIsWritable } from '../src/server/bootstrapCache';

describe('bootstrapCacheIsWritable', () => {
    let appPath: string;

    beforeEach(async () => {
        appPath = await mkdtemp(join(tmpdir(), 'nativephp-app-'));
        await mkdir(join(appPath, 'bootstrap', 'cache'), { recursive: true });
    });

    afterEach(async () => {
        await chmod(join(appPath, 'bootstrap', 'cache'), 0o755);
        await rm(appPath, { recursive: true, force: true });
    });

    it('is true for an installed app', () => {
        expect(bootstrapCacheIsWritable(appPath)).toBe(true);
    });

    it('is false for a read-only app, such as a mounted AppImage', async () => {
        await chmod(join(appPath, 'bootstrap', 'cache'), 0o555);

        expect(bootstrapCacheIsWritable(appPath)).toBe(false);
    });

    it('is false when the folder is missing', () => {
        expect(bootstrapCacheIsWritable(join(appPath, 'nowhere'))).toBe(false);
    });
});
