import en from '@/locales/en';
import es from '@/locales/es';
import ptBR from '@/locales/pt-BR';

function keys(table: object, prefix = ''): string[] {
  return Object.entries(table).flatMap(([key, value]) =>
    typeof value === 'object' && value !== null
      ? keys(value, `${prefix}${key}.`)
      : [`${prefix}${key}`]
  );
}

it.each([
  ['en', en],
  ['es', es],
])('%s has exactly the same keys as pt-BR', (_name, table) => {
  expect(keys(table).sort()).toEqual(keys(ptBR).sort());
});
