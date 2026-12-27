import 'server-only';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import type { WikiPageView, WikiTopicView } from '../model/wikiTypes';

const read = async <T>(...name: string[]) => JSON.parse(await readFile(path.join(process.cwd(), 'public/data', ...name), 'utf8')) as T;
export const readPage = (topic: string, slug: string) => read<WikiPageView>('pages', topic, `${slug}.json`);
export const readTopic = (topic: string) => read<WikiTopicView>('topics', `${topic}.json`);
