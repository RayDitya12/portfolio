import { useLang } from '../hooks/useLang'

export function Ticker() {
  const { copy } = useLang()
  const ticker = copy.ticker
  // Four copies, not two: the loop only reads seamless while the second half
  // of the track is wider than the viewport, and one copy is narrower than the
  // widest container the page allows.
  const loop = [...ticker, ...ticker, ...ticker, ...ticker]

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
