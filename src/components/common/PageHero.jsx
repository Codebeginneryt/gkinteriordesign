import { motion } from 'framer-motion'
import LazyImage from '@/components/common/LazyImage'

export default function PageHero({ title, subtitle, image }) {
  return (
    <section className="relative overflow-hidden bg-cream pt-20 sm:pt-24 md:pt-32">
      <div className="mx-auto max-w-7xl px-4 pb-8 text-center sm:px-6 sm:pb-12 md:px-10 md:pb-16">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-3 text-[10px] uppercase tracking-[0.2em] text-mute sm:mb-4 sm:text-[12px] sm:tracking-[0.28em]"
        >
          GK Interior · Inside Studio
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="text-[clamp(2rem,8vw,4.5rem)] font-medium leading-[1.08] text-ink md:text-6xl lg:text-7xl"
        >
          {title}
        </motion.h1>
        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-4 max-w-2xl text-[12px] uppercase leading-relaxed tracking-[0.12em] text-mute sm:mt-5 sm:text-[14px] sm:tracking-[0.16em] md:text-[15px]"
          >
            {subtitle}
          </motion.p>
        )}
      </div>

      {image && (
        <motion.div
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative h-[32vh] min-h-[220px] w-full overflow-hidden sm:h-[42vh] sm:min-h-[280px] md:h-[52vh]"
        >
          <LazyImage
            src={image}
            alt=""
            fill
            priority
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-cream via-transparent to-cream/40" />
        </motion.div>
      )}
    </section>
  )
}
