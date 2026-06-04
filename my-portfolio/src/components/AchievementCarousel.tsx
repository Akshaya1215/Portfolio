import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

type Achievement = {
  title: string
  image: string
  year: string
}

type Props = {
  items: Achievement[]
}

export default function AchievementCarousel({
  items
}: Props) {
  const [active, setActive] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setActive(prev =>
        (prev + 1) % items.length
      )
    }, 2000)

    return () => clearInterval(timer)
  }, [items.length])

  return (
    <div
      className="
      relative
      h-[600px]
      flex
      items-center
      justify-center
      overflow-hidden
      "
      style={{
        perspective: '1800px'
      }}
    >
      {items.map((item, index) => {

        const offset =
          (index - active + items.length) %
          items.length

        let x = 0
        let rotateY = 0
        let scale = 1
        let opacity = 1

        if (offset === 0) {
          x = 0
          rotateY = 0
          scale = 1
        }

        else if (offset === 1) {
          x = 320
          rotateY = -60
          scale = 0.7
          opacity = 0.5
        }

        else if (
          offset === items.length - 1
        ) {
          x = -320
          rotateY = 60
          scale = 0.7
          opacity = 0.5
        }

        else {
          opacity = 0
          scale = 0.5
        }

        return (
          <motion.div
            key={index}
            className="absolute"
            animate={{
              x,
              rotateY,
              scale,
              opacity
            }}
            transition={{
              duration: 1
            }}
          >
            <div
              className="
              w-[400px]
              overflow-hidden
              rounded-[30px]
              border
              border-cyan/20
              bg-[#071421]
              shadow-[0_0_50px_rgba(0,207,255,0.15)]
              "
            >
              <img
                src={item.image}
                alt={item.title}
                className="
                h-[260px]
                w-full
                object-cover
                "
              />

              <div className="p-5">
                <h3
                  className="
                  text-xl
                  font-bold
                  text-cyan
                  "
                >
                  {item.title}
                </h3>

                <p className="mt-2 text-white/60">
                  {item.year}
                </p>
              </div>
            </div>
          </motion.div>
        )
      })}
    </div>
  )
}