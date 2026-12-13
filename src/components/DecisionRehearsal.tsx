import { useId, useRef, useState } from 'react';

interface Props {
  title: string;
  moments: [string, string][];
  draft: string;
  choices: [string, string][];
  revision: string;
}

export default function DecisionRehearsal({ title, moments, draft, choices, revision }: Props) {
  const group = useId();
  const firstChoice = useRef<HTMLInputElement>(null);
  const [choice, setChoice] = useState<number | null>(null);

  return (
    <section aria-label={title} className="not-prose overflow-hidden rounded-2xl border border-stone-300 bg-white shadow-sm">
      <div className="bg-ink p-5 text-white sm:p-7">
        <p className="text-sm text-amber-200">교육용 예시 · 실제로 전송되거나 저장되지 않습니다</p>
        <h2 className="mt-2 text-xl font-bold">{title}</h2>
        <ol className="mt-5 space-y-3">
          {moments.map(([time, event]) => (
            <li key={time} className="flex gap-4">
              <span className="shrink-0 font-mono text-amber-200">{time}</span>
              <span>{event}</span>
            </li>
          ))}
        </ol>
      </div>
      <div className="p-5 sm:p-7">
        <div className="border-l-4 border-amber-400 bg-amber-50 p-4">
          <p className="text-sm font-bold text-amber-900">검토할 초안</p>
          <p className="mt-1">{draft}</p>
        </div>
        <fieldset className="mt-5">
          <legend className="font-bold">교수님이라면 어떻게 하시겠어요?</legend>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {choices.map(([label], index) => (
              <label key={label} className="flex cursor-pointer items-center gap-2 rounded-lg border border-stone-400 px-3 py-3 font-semibold hover:border-ink has-checked:bg-ink has-checked:text-white focus-within:outline-2 focus-within:outline-offset-2">
                <input type="radio" name={group} ref={index === 0 ? firstChoice : undefined}
                  checked={choice === index} onChange={() => setChoice(index)} />
                {label}
              </label>
            ))}
          </div>
        </fieldset>
        <div role="status" aria-atomic="true">
          {choice !== null && (
            <div className="mt-4">
              <p>{choices[choice][1]}</p>
              <p className="mt-3 rounded-lg bg-teal-50 p-4 text-teal-950"><strong>수정안</strong> · {revision}</p>
            </div>
          )}
        </div>
        {choice !== null && (
          <button type="button" className="mt-3 cursor-pointer py-2 text-sm underline underline-offset-4"
            onClick={() => { setChoice(null); firstChoice.current?.focus(); }}>다시 판단하기</button>
        )}
      </div>
    </section>
  );
}
