import type { DbmsData, DbmsProgressMap, DbmsQuestion, DbmsTopic, DbmsUnit } from '../types/dbms';

/** "Data, DBMS Concepts … (Lecture 1)" → { title: "Data, DBMS Concepts …", lecture: "Lecture 1" } */
export function splitTopicTitle(title: string): { title: string; lecture: string | null } {
  const m = title.match(/^(.*?)\s*\((Lectures?\s[^)]+)\)\s*$/);
  if (!m) return { title, lecture: null };
  return { title: m[1], lecture: m[2] };
}

/** Topic codes referenced by a question tag like "Topic 2.1 / 1.5". */
export function topicCodesFromTag(tag: string): string[] {
  return tag.match(/\d+\.\d+/g) ?? [];
}

export interface FlatTopic {
  topic: DbmsTopic;
  unit: DbmsUnit;
  index: number;
}

export function flattenTopics(data: DbmsData): FlatTopic[] {
  const out: FlatTopic[] = [];
  for (const unit of data.units) {
    for (const topic of unit.topics) out.push({ topic, unit, index: out.length });
  }
  return out;
}

export function questionsByTopic(data: DbmsData): Map<string, DbmsQuestion[]> {
  const map = new Map<string, DbmsQuestion[]>();
  for (const unit of data.units) {
    for (const q of [...unit.shortQuestions, ...unit.longQuestions]) {
      for (const code of topicCodesFromTag(q.topicTag)) {
        const list = map.get(code) ?? [];
        if (!list.includes(q)) list.push(q);
        map.set(code, list);
      }
    }
  }
  return map;
}

export function unitItemIds(unit: DbmsUnit): string[] {
  return [
    ...unit.topics.map((t) => t.id),
    ...unit.shortQuestions.map((q) => q.id),
    ...unit.longQuestions.map((q) => q.id),
  ];
}

export function allItemIds(data: DbmsData): string[] {
  return [
    ...data.units.flatMap(unitItemIds),
    ...data.pyq.groups.flatMap((g) => g.items.map((i) => i.id)),
  ];
}

export function countStatus(ids: string[], progress: DbmsProgressMap) {
  let got = 0;
  let shaky = 0;
  for (const id of ids) {
    if (progress[id] === 'got_it') got++;
    else if (progress[id] === 'shaky') shaky++;
  }
  return { got, shaky, total: ids.length, fresh: ids.length - got - shaky };
}
