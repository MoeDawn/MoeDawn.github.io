const { test } = require('node:test');
const assert = require('node:assert');
const { SERVERS_ACTIVE, SERVERS_ARCHIVED } = require('../js/servers.js');

// 本方域名（含子域）—— 开放服地址必须落在这些域名下
const OUR_DOMAINS = ['ssjj2.top', 'ssjj3.top'];
const isOurAddress = (addr) => OUR_DOMAINS.some(d => addr === d || addr.endsWith('.' + d));

test('active servers: fields complete, address on our domains', () => {
  assert.ok(SERVERS_ACTIVE.length > 0, '至少要有一个开放中的服务器');
  for (const s of SERVERS_ACTIVE) {
    assert.ok(s.name && s.version && s.address && s.modpack, '开放服缺少字段: ' + (s.name || '(未命名)'));
    assert.ok(isOurAddress(s.address), '开放服地址不在本方域名下: ' + s.address);
  }
});

test('archived servers: all closed, dated, fields complete', () => {
  assert.ok(SERVERS_ARCHIVED.length > 0, '档案馆不应为空');
  for (const s of SERVERS_ARCHIVED) {
    assert.equal(s.closed, true, '归档服未标记 closed: ' + s.name);
    assert.ok(s.archived, '归档服缺少归档日期: ' + s.name);
    assert.ok(s.name && s.version && s.address, 'missing field in ' + s.name);
  }
});

test('服务器名称全局唯一（开放 + 归档）', () => {
  const names = [...SERVERS_ACTIVE, ...SERVERS_ARCHIVED].map(s => s.name);
  assert.equal(names.length, new Set(names).size, '存在重名服务器: ' + names.join(', '));
});
