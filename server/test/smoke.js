const { spawn } = require('node:child_process');
const assert = require('node:assert/strict');

const port = 3137;
const baseUrl = `http://127.0.0.1:${port}`;
const server = spawn(process.execPath, ['src/server.js'], {
  cwd: __dirname + '/..',
  env: { ...process.env, PORT: String(port) },
  stdio: 'ignore'
});

async function waitForServer() {
  for (let attempt = 0; attempt < 30; attempt += 1) {
    if (server.exitCode !== null) throw new Error('El servidor terminó antes de iniciar.');
    try {
      const response = await fetch(`${baseUrl}/api/health`);
      if (response.ok) return;
    } catch {}
    await new Promise(resolve => setTimeout(resolve, 500));
  }
  throw new Error('El servidor Express no respondió a tiempo.');
}

(async () => {
  try {
    await waitForServer();

    const health = await fetch(`${baseUrl}/api/health`).then(r => r.json());
    assert.equal(health.status, 'ok');

    const allGames = await fetch(`${baseUrl}/api/games`).then(r => r.json());
    assert.ok(Array.isArray(allGames));
    assert.ok(allGames.length >= 6, 'El catálogo debe contener al menos seis videojuegos.');

    const filtered = await fetch(`${baseUrl}/api/games?q=Forza`).then(r => r.json());
    assert.ok(filtered.length > 0, 'La búsqueda Forza debe devolver resultados.');
    assert.ok(filtered.every(game => /forza/i.test(game.title)));

    const empty = await fetch(`${baseUrl}/api/games?q=sin-resultados-xyz`).then(r => r.json());
    assert.equal(empty.length, 0, 'Una búsqueda inexistente debe devolver una lista vacía.');

    console.log('API smoke tests: health, catálogo, filtro y búsqueda vacía correctos.');
  } catch (error) {
    console.error(error);
    process.exitCode = 1;
  } finally {
    server.kill('SIGTERM');
  }
})();
