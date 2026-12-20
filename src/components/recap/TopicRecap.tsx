import { unit1Recaps } from './Unit1Recap';
import { unit2Recaps } from './Unit2Recap';
import { unit3Recaps } from './Unit3Recap';
import { unit4Recaps } from './Unit4Recap';
import { unit5Recaps } from './Unit5Recap';

const RECAPS = { ...unit1Recaps, ...unit2Recaps, ...unit3Recaps, ...unit4Recaps, ...unit5Recaps };

/** The topic's memory card, shown after the theory and before the practice questions. */
export function TopicRecap({ topicId }: { topicId: string }) {
  const render = RECAPS[topicId];
  if (!render) return null;
  return (
    <div key={topicId} className="mt-10">
      {render()}
    </div>
  );
}
