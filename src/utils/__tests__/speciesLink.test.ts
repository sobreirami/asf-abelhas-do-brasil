import { speciesIdFromReferrer, speciesIdFromUrl } from '@/utils/speciesLink';

it.each([
  ['https://asfabelhasdobrasil.com.br/species/jatai', 'jatai'],
  ['https://asfabelhasdobrasil.com.br/species/abelha-cortadeira?utm_source=x', 'abelha-cortadeira'],
  ['asfabelhasdobrasil://species/jatai', 'jatai'],
  ['asfabelhasdobrasil:///species/jatai', 'jatai'],
  ['https://asfabelhasdobrasil.com.br/', null],
  ['https://asfabelhasdobrasil.com.br/species/../settings', null],
  [null, null],
])('reads the species of the link %s', (url, id) => {
  expect(speciesIdFromUrl(url)).toBe(id);
});

it.each([
  ['species=jatai', 'jatai'],
  ['utm_source=site&species=abelha-cortadeira&utm_medium=web', 'abelha-cortadeira'],
  ['utm_source=google-play&utm_medium=organic', null],
  ['species=../settings', null],
  ['', null],
  [null, null],
])('reads the species of the install referrer %s', (referrer, id) => {
  expect(speciesIdFromReferrer(referrer)).toBe(id);
});
