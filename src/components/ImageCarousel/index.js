import React, { useRef, useState } from 'react'
import { IoIosArrowBack, IoIosArrowForward } from 'react-icons/io'

import {
  Wrapper,
  Track,
  Slide,
  Placeholder,
  NavButton,
  Dots,
  Dot,
} from './styles'

const PLACEHOLDER_COUNT = 3

export default function ImageCarousel({ images = [], label = 'Galeria de imagens' }) {
  const trackRef = useRef(null)
  const [active, setActive] = useState(0)

  const slides = images.length
    ? images
    : Array.from({ length: PLACEHOLDER_COUNT }, () => null)

  const goTo = (index) => {
    const track = trackRef.current
    if (!track) return
    const target = (index + slides.length) % slides.length
    track.scrollTo({ left: target * track.clientWidth, behavior: 'smooth' })
  }

  const onScroll = () => {
    const track = trackRef.current
    if (!track || !track.clientWidth) return
    setActive(Math.round(track.scrollLeft / track.clientWidth))
  }

  return (
    <Wrapper role="group" aria-roledescription="carrossel" aria-label={label}>
      <Track ref={trackRef} onScroll={onScroll}>
        {slides.map((image, i) => (
          <Slide
            key={i}
            aria-roledescription="slide"
            aria-label={`${i + 1} de ${slides.length}`}
          >
            {image ? (
              <img src={image.src} alt={image.alt || ''} loading="lazy" />
            ) : (
              <Placeholder>Imagem {i + 1}</Placeholder>
            )}
          </Slide>
        ))}
      </Track>

      {slides.length > 1 && (
        <>
          <NavButton type="button" $side="left" aria-label="Imagem anterior" onClick={() => goTo(active - 1)}>
            <IoIosArrowBack />
          </NavButton>
          <NavButton type="button" $side="right" aria-label="Próxima imagem" onClick={() => goTo(active + 1)}>
            <IoIosArrowForward />
          </NavButton>
          <Dots>
            {slides.map((_, i) => (
              <Dot
                key={i}
                type="button"
                $active={i === active}
                aria-label={`Ir para imagem ${i + 1}`}
                aria-current={i === active}
                onClick={() => goTo(i)}
              />
            ))}
          </Dots>
        </>
      )}
    </Wrapper>
  )
}
