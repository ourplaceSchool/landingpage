import React, { useEffect, useState } from "react"
import ImageCarousel from "../ImageCarousel"
import { Accordion, AccordionContent, AccordionHeader, AccordionIcon, AccordionItem, AccordionPanel, AccordionWrapper } from "./styles"

function AccordionComponent({ items }) {
  const [openId, setOpenId] = useState(items[0].id)

  const toggle = (id) => setOpenId((current) => (current === id ? null : id))

  useEffect(() => {
    const ids = items.map((item) => item.id)
    const openFromHash = (hash) => {
      const id = (hash || '').replace('#', '')
      if (ids.includes(id)) setOpenId(id)
    }

    openFromHash(window.location.hash)

    const onClick = (e) => {
      const link = e.target.closest && e.target.closest('a[href^="#"]')
      if (link) openFromHash(link.getAttribute('href'))
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [items])

  return (
    <AccordionWrapper>
        <Accordion>
        {items.map(({ id, title, content, images }) => {
            const isOpen = openId === id
            return (
            <AccordionItem key={id} id={id} $open={isOpen}>
                <AccordionHeader
                type="button"
                aria-expanded={isOpen}
                aria-controls={`${id}-panel`}
                onClick={() => toggle(id)}
                >
                {title}
                <AccordionIcon $open={isOpen} aria-hidden="true" />
                </AccordionHeader>
                <AccordionPanel id={`${id}-panel`} role="region" $open={isOpen}>
                <div>
                    <AccordionContent>{content}</AccordionContent>
                    {images && <ImageCarousel images={images} label={`Imagens: ${title}`} />}
                </div>
                </AccordionPanel>
            </AccordionItem>
            )
        })}
        </Accordion>
    </AccordionWrapper>
  )
}

export default function AccordionList({items}) {
  return (
    <AccordionComponent items={items} />
  )
}