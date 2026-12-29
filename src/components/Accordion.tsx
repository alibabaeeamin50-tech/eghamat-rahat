import { useState } from 'react'
import Icon from './Icon'

export type AccordionItem = {
  id: string
  question: string
  answer: string
}

export type AccordionProps = {
  items: AccordionItem[]
}

export function Accordion({ items }: AccordionProps) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null)

  return (
    <div>
      {items.map((item) => {
        const isOpen = openId === item.id
        return (
          <div key={item.id} className={`acc${isOpen ? ' is-open' : ''}`}>
            <button
              type="button"
              className="acc__head"
              aria-expanded={isOpen}
              aria-controls={`${item.id}-panel`}
              onClick={() => setOpenId(isOpen ? null : item.id)}
            >
              {item.question}
              <Icon name="chevronDown" />
            </button>
            {isOpen && (
              <div className="acc__body" id={`${item.id}-panel`}>
                {item.answer}
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}

export default Accordion
