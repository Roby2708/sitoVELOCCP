import type { Server } from 'node:http';
import type { AddressInfo } from 'node:net';
import { afterEach, expect, it } from 'vitest';
import { INTESTAZIONI, creaServer } from '../../src/server/avvio.mjs';

let server: Server | undefined;
afterEach(() => new Promise((fatto) => (server ? server.close(fatto) : fatto(undefined))));

async function apri(gestore: Parameters<typeof creaServer>[0], opzioni?: { hsts?: boolean }) {
  server = creaServer(gestore, opzioni);
  await new Promise<void>((pronto) => server!.listen(0, '127.0.0.1', pronto));
  return fetch(`http://127.0.0.1:${(server.address() as AddressInfo).port}/`);
}

it('mette le intestazioni di sicurezza su ogni risposta, anche sugli errori', async () => {
  const r = await apri((_req, res) => res.writeHead(404).end());
  for (const [nome, valore] of Object.entries(INTESTAZIONI)) expect(r.headers.get(nome)).toBe(valore);
  expect(r.headers.get('strict-transport-security')).toBeNull();
});

it('HSTS solo se richiesto', async () => {
  const r = await apri((_req, res) => res.end('ok'), { hsts: true });
  expect(r.headers.get('strict-transport-security')).toBe('max-age=31536000');
});

it('una risposta può sostituire la CSP con la propria', async () => {
  const r = await apri((_req, res) => res.writeHead(200, { 'content-security-policy': "default-src 'none'" }).end());
  expect(r.headers.get('content-security-policy')).toBe("default-src 'none'");
});
