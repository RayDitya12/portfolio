import { skills } from '../data/content'
import { Reveal, SectionMark } from './ui/Bits'

export function Skills() {
  return (
    <section id="skills" className="relative border-t border-rule py-24 md:py-32">
      <div className="rule-grid pointer-events-none absolute inset-0 hidden opacity-45 md:block" aria-hidden="true" />

      <div className="relative mx-auto max-w-[1440px] px-5 md:px-8">
        <Reveal>
          <SectionMark index="04" label="Skills" />
          <h2 className="display headline mt-6 max-w-[18ch]">
            A toolkit, <span className="font-medium text-fg-soft">sorted by what it is for</span>
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-y-12 md:grid-cols-3 md:gap-x-8">
          {skills.map((group, groupIndex) => (
            <Reveal key={group.group} delay={groupIndex * 0.08} className="md:px-4 md:first:pl-0 md:last:pr-0">
              <div className="flex items-baseline justify-between border-b border-rule pb-3">
                <h3 className="display text-[17px] tracking-tight">{group.group}</h3>
                <span className="num text-[12px] text-fg-soft">{String(group.items.length).padStart(2, '0')}</span>
              </div>
              <ul className="mt-2">
                {group.items.map((item, index) => (
                  <li
                    key={item}
                    className="group flex items-baseline gap-3 border-b border-rule py-2.5 transition-colors duration-300 hover:text-orange-ink"
                  >
                    <span className="num text-[11px] text-fg-soft">{String(index + 1).padStart(2, '0')}</span>
                    <span className="text-[14.5px] transition-transform duration-500 ease-[var(--ease-glide)] group-hover:translate-x-1.5">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
