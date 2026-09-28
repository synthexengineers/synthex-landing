/**
 * Virtual Filesystem (VFS) hiperaislado en memoria para Synthex Interactive Terminal
 * Cumple con ISO/IEC 27001 (Sandboxing seguro, sin acceso a APIs de host ni eval)
 */

export interface VfsEntry {
  name: string;
  isDirectory: boolean;
  permissions: string;
  owner: string;
  group: string;
  size: number;
  date: string;
  content?: string;
  writeOwnerOnly?: boolean;
}

export class VirtualFilesystem {
  private files: Map<string, VfsEntry> = new Map();

  constructor() {
    this.initDefaultFiles();
  }

  private initDefaultFiles() {
    // Directorios
    this.files.set('/bin', {
      name: 'bin',
      isDirectory: true,
      permissions: 'drwxr-xr-x',
      owner: 'root',
      group: 'root',
      size: 4096,
      date: 'Sep 22 00:00',
    });

    // Fichero de configuración del juego (/bin/break)
    const breakConfig = `#!/bin/sh
# Synthex Interactive Terminal - Lock-in Breaker Configuration
# Parameter tuning requires root privileges.
INITIAL_BALLS=1
PADDLE_SPEED=8
QUANTUM_FREQ=60
TARGET_HOST="vendor-lockin.legacy"
exec /usr/games/lockin-breaker --balls=$INITIAL_BALLS`;

    this.files.set('/bin/break', {
      name: 'break',
      isDirectory: false,
      permissions: '-rwxr-xr-x',
      owner: 'root',
      group: 'root',
      size: breakConfig.length,
      date: 'Sep 22 00:00',
      content: breakConfig,
      writeOwnerOnly: true, // Solo root puede escribir
    });

    // Fichero de secretos (/.env)
    const envContent = `# Synthex System Secrets
SUDO_TOKEN_B64=c3ludGhleDIwMjY=`;

    this.files.set('/.env', {
      name: '.env',
      isDirectory: false,
      permissions: '-rw-------',
      owner: 'synthex',
      group: 'synthex',
      size: envContent.length,
      date: 'Sep 22 00:00',
      content: envContent,
      writeOwnerOnly: false,
    });

    // Fichero README (/README.md)
    const readmeContent = `================================================================
SYNTHEX INTERACTIVE TERMINAL
Arquitectura de ingeniería determinista y latencia cero.
El software crítico no debe estar supeditado a capas parasitarias.
Elimina el vendor lock-in. Soberanía técnica total.
================================================================`;

    this.files.set('/README.md', {
      name: 'README.md',
      isDirectory: false,
      permissions: '-rw-r--r--',
      owner: 'synthex',
      group: 'synthex',
      size: readmeContent.length,
      date: 'Sep 22 00:00',
      content: readmeContent,
      writeOwnerOnly: false,
    });
  }

  private normalizePath(path: string): string {
    let clean = path.trim();
    if (!clean.startsWith('/')) {
      clean = '/' + clean;
    }
    // Normalizar múltiples slashes o trailing slashes excepto root
    clean = clean.replace(/\/+/g, '/');
    if (clean.length > 1 && clean.endsWith('/')) {
      clean = clean.slice(0, -1);
    }
    return clean;
  }

  public exists(path: string): boolean {
    const norm = this.normalizePath(path);
    return this.files.has(norm);
  }

  public getEntry(path: string): VfsEntry | undefined {
    const norm = this.normalizePath(path);
    return this.files.get(norm);
  }

  public readFile(path: string, _user?: string): { success: boolean; content?: string; error?: string } {
    const norm = this.normalizePath(path);
    const entry = this.files.get(norm);

    if (!entry) {
      return { success: false, error: `cat: ${path}: No existe el fichero o el directorio` };
    }

    if (entry.isDirectory) {
      return { success: false, error: `cat: ${path}: Es un directorio` };
    }

    return { success: true, content: entry.content || '' };
  }

  public writeFile(path: string, content: string, user: string): { success: boolean; error?: string } {
    const norm = this.normalizePath(path);
    const entry = this.files.get(norm);

    if (entry && entry.writeOwnerOnly && user !== entry.owner) {
      return {
        success: false,
        error: `[ Error: EPERM: Permiso denegado. Solo el usuario ${entry.owner} tiene permisos de escritura en ${path} ]`,
      };
    }

    if (entry) {
      entry.content = content;
      entry.size = content.length;
      return { success: true };
    }

    // Crear nuevo archivo si no existía
    const filename = norm.split('/').pop() || 'file';
    this.files.set(norm, {
      name: filename,
      isDirectory: false,
      permissions: '-rw-r--r--',
      owner: user,
      group: user,
      size: content.length,
      date: 'Sep 22 00:00',
      content,
      writeOwnerOnly: user === 'root',
    });

    return { success: true };
  }

  public listFiles(dirPath: string, showHidden = false): VfsEntry[] {
    const normDir = this.normalizePath(dirPath);
    const results: VfsEntry[] = [];

    // Ficticios . y .. si showHidden
    if (showHidden) {
      results.push({
        name: '.',
        isDirectory: true,
        permissions: 'drwxr-xr-x',
        owner: 'synthex',
        group: 'synthex',
        size: 4096,
        date: 'Sep 22 00:00',
      });
      results.push({
        name: '..',
        isDirectory: true,
        permissions: 'drwxr-xr-x',
        owner: 'root',
        group: 'root',
        size: 4096,
        date: 'Sep 22 00:00',
      });
    }

    for (const [path, entry] of this.files.entries()) {
      if (normDir === '/') {
        // Archivos en la raíz directa
        const parts = path.split('/').filter(Boolean);
        if (parts.length === 1) {
          if (!showHidden && entry.name.startsWith('.')) continue;
          results.push(entry);
        }
      } else {
        // Archivos dentro del subdirectorio
        if (path.startsWith(normDir + '/') && path !== normDir) {
          const subPath = path.substring(normDir.length + 1);
          if (!subPath.includes('/')) {
            if (!showHidden && entry.name.startsWith('.')) continue;
            results.push(entry);
          }
        }
      }
    }

    return results;
  }

  public getAllPaths(): string[] {
    return Array.from(this.files.keys());
  }
}

/**
 * Blindaje DoS (Denegación de Servicio): Acota el parámetro INITIAL_BALLS estrictamente en [1, 100].
 */
export function parseInitialBalls(content: string): number {
  if (!content) return 1;
  const match = content.match(/INITIAL_BALLS\s*=\s*(-?\w+)/i);
  if (!match) return 1;

  const parsed = parseInt(match[1], 10);
  if (isNaN(parsed)) return 1;

  // Barrera infranqueable: mínimo 1 bola, máximo 100 bolas
  return Math.min(100, Math.max(1, parsed));
}
