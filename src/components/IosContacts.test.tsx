import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { IosContacts } from './IosContacts';

const people = [{ id: 'b', name: 'Bob' }, { id: 'z', name: '张三' }, { id: 'a', name: 'Alice', starred: true }];
const render = (query: string) => renderToStaticMarkup(createElement(IosContacts, {
  people, query, onQueryChange: () => {}, onOpen: () => {}, requests: null, pendingCount: 2,
}));

test('contact directory groups and orders names and exposes matching navigation anchors', () => {
  const markup = render('');
  assert.ok(markup.indexOf('>Alice<') < markup.indexOf('>Bob<'));
  assert.match(markup, /id="ios-contact-A"/);
  assert.match(markup, /id="ios-contact-B"/);
  assert.match(markup, /id="ios-contact-Z"/);
  assert.match(markup, /张三/);
  assert.match(markup, /姓名索引/);
});

test('search filters the directory and index together, including empty results', () => {
  const markup = render(' ali ');
  assert.match(markup, /Alice/);
  assert.doesNotMatch(markup, />Bob</);
  assert.doesNotMatch(markup, /id="ios-contact-B"/);
  assert.match(render('不存在'), /无搜索结果/);
});
