'use client'

import { useId, useRef, useState, type KeyboardEvent } from 'react'

// Tabs (dark = active, grey = inactive) with a list of lines under the active one. Every panel is in the HTML, so all
// the text is there for search engines and without JavaScript; arrow keys move between tabs.

export type Tab = { label: string; title: string; items: string[] }

export function Tabs({ tabs, label }: { tabs: Tab[]; label: string }) {
  const [active, setActive] = useState(0)
  const id = useId()
  const buttons = useRef<(HTMLButtonElement | null)[]>([])
  const move = (event: KeyboardEvent, index: number) => {
    const next = event.key === 'ArrowRight' ? index + 1 : event.key === 'ArrowLeft' ? index - 1 : event.key === 'Home' ? 0 : event.key === 'End' ? tabs.length - 1 : null
    if (next === null) return
    event.preventDefault()
    const target = (next + tabs.length) % tabs.length
    setActive(target)
    buttons.current[target]?.focus()
  }
  return <div className="tabs">
    <div className="tab-list" role="tablist" aria-label={label}>
      {tabs.map((tab, index) => <button key={tab.label} ref={element => { buttons.current[index] = element }} type="button" role="tab"
        id={`${id}-tab-${index}`} aria-selected={active === index} aria-controls={`${id}-panel-${index}`} tabIndex={active === index ? 0 : -1}
        onClick={() => setActive(index)} onKeyDown={event => move(event, index)}>
        <span className="tab-number">{String(index + 1).padStart(2, '0')}</span>{tab.label}
      </button>)}
    </div>
    {tabs.map((tab, index) => <div key={tab.label} role="tabpanel" id={`${id}-panel-${index}`} aria-labelledby={`${id}-tab-${index}`} hidden={active !== index} className="tab-panel">
      <h3>{tab.title}</h3>
      <ul>{tab.items.map(item => <li key={item}>{item}</li>)}</ul>
    </div>)}
  </div>
}
