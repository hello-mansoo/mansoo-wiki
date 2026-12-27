// The folders have an order (MAY_USE in eslint.config.mjs). Inside a folder, too, imports never run in a circle: whatever
// you open, you can read it from the bottom up, and take a part out without unpicking the rest.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import { expect, it } from 'vitest';

const files = readdirSync('src', { recursive: true, encoding: 'utf8' }).filter((name) => /\.tsx?$/.test(name) && !/\.test\./.test(name)).map((name) => path.join('src', name));
const isFile = (name: string) => existsSync(name) && statSync(name).isFile();
const importsOf = (file: string) =>
  Array.from(readFileSync(file, 'utf8').matchAll(/(?:^import |^export |^\} |\bimport\()(?:[^'"\n]*from )?['"](@\/|\.\.?\/)([^'"]+)['"]/gm), ([, start, rest]) =>
    ['', '.ts', '.tsx', '/index.ts'].map((end) => (start === '@/' ? path.join('src', rest) : path.join(path.dirname(file), start + rest)) + end).find(isFile),
  ).filter((name) => name !== undefined);

it('no file imports itself through others', () => {
  const graph = new Map(files.map((file) => [file, importsOf(file)]));
  expect(Array.from(graph.values()).flat().length).toBeGreaterThan(200);
  const done = new Set<string>();
  const circles: string[] = [];
  const visit = (file: string, way: string[]) => {
    if (way.includes(file)) return void circles.push([...way.slice(way.indexOf(file)), file].join(' → '));
    if (done.has(file)) return;
    for (const next of graph.get(file) ?? []) visit(next, [...way, file]);
    done.add(file);
  };
  files.forEach((file) => visit(file, []));
  expect(circles).toEqual([]);
});
