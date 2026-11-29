import { accessSync, constants } from 'fs';
import { join } from 'path';

/*
 * Outside a secure build, `artisan optimize` writes its caches into the app's own
 * bootstrap/cache. An AppImage mounts the app read-only, so the command can only fail
 * there, on every launch. Checking first lets the app start uncached, without the error.
 */
export function bootstrapCacheIsWritable(appPath: string): boolean {
    try {
        accessSync(join(appPath, 'bootstrap', 'cache'), constants.W_OK);

        return true;
    } catch {
        return false;
    }
}
