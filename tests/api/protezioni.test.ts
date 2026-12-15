import { expect, it } from 'vitest';
import { chiaveDiRete } from '../../src/server/protezioni.ts';

it('senza proxy usa la connessione e ignora X-Forwarded-For', () => {
  expect(chiaveDiRete('203.0.113.7', '1.2.3.4', 0)).toBe('203.0.113.7');
  expect(chiaveDiRete('::ffff:203.0.113.7', null, 0)).toBe('203.0.113.7');
});

it('con un proxy prende l\'ultima voce, non quelle inventate da chi scrive', () => {
  expect(chiaveDiRete('127.0.0.1', '1.2.3.4, 203.0.113.7', 1)).toBe('203.0.113.7');
  expect(chiaveDiRete('127.0.0.1', '1.2.3.4, 203.0.113.7, 10.0.0.2', 2)).toBe('203.0.113.7');
  expect(chiaveDiRete('127.0.0.1', null, 1)).toBeNull();
});

it('proxy non indicato: dietro una rete interna nessun limite comune', () => {
  expect(chiaveDiRete('127.0.0.1', '203.0.113.7', null)).toBeNull();
  expect(chiaveDiRete('203.0.113.7', null, null)).toBe('203.0.113.7');
});

it('IPv6: una rete /64 conta come un solo indirizzo', () => {
  const a = chiaveDiRete('2001:db8:1:2::1', null, 0);
  expect(a).toBe(chiaveDiRete('2001:0db8:1:2:aaaa:bbbb:cccc:dddd', null, 0));
  expect(a).not.toBe(chiaveDiRete('2001:db8:1:3::1', null, 0));
});
