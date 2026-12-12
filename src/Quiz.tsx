import { useState } from 'react';
type Q = { q: string; options: string[]; answer: number; why: string };
export default function Quiz({ questions }: { questions: Q[] }) {
  const [picked, setPicked] = useState<Record<number, number>>({});
  return <>{questions.map((item, i) => (
    <fieldset key={item.q}>
      <legend>{item.q}</legend>
      {item.options.map((o, j) => (
        <label key={o}>
          <input type="radio" name={`q${i}`} checked={picked[i] === j}
            onChange={() => setPicked({ ...picked, [i]: j })} /> {o}
        </label>
      ))}
      {i in picked && <p role="status">{picked[i] === item.answer ? 'Correct. ' : 'Not quite. '}{item.why}</p>}
    </fieldset>
  ))}</>;
}
