import { ticker } from '../data/content'

export function Ticker() {
  const loop = [...ticker, ...ticker]

  return (
    <div className="overflow-hidden border-y border-rule bg-bg-deep/70 py-3.5" aria-hidden="true">
      <div className="marquee-track">
        {loop.map((word, index) => (
          <span key={`${word}-${index}`} className="tag flex items-center gap-8 pr-8 whitespace-nowrap text-fg-soft">
            {word}
            <span className="text-orange">✳</span>
          </span>
        ))}
      </div>
    </div>
  )
}
