import { motion } from 'framer-motion';

export function Hero() {
  return (
    <section className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden">
      {/* Sophisticated background — deep coffee gradient with decorative elements */}
      <div className="absolute inset-0 z-0" style={{ background: 'linear-gradient(135deg, #2C1A0E 0%, #4A2F1A 40%, #6F4E37 75%, #3D2513 100%)' }}>
        {/* Subtle radial glow */}
        <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 70% 60% at 60% 40%, rgba(180,130,80,0.18) 0%, transparent 70%)' }} />

        {/* Fine dot grid */}
        <div className="absolute inset-0 opacity-[0.07]" style={{
          backgroundImage: 'radial-gradient(circle, #D4B896 1px, transparent 1px)',
          backgroundSize: '36px 36px',
        }} />

        {/* Large decorative circle — top right */}
        <div className="absolute -top-32 -right-32 w-[520px] h-[520px] rounded-full border border-[#C4956A]/20" />
        <div className="absolute -top-20 -right-20 w-[380px] h-[380px] rounded-full border border-[#C4956A]/10" />

        {/* Large decorative circle — bottom left */}
        <div className="absolute -bottom-40 -left-40 w-[600px] h-[600px] rounded-full border border-[#C4956A]/15" />

        {/* Thin horizontal rule — luxury detail */}
        <div className="absolute top-1/2 left-0 w-full h-[1px] -translate-y-1/2 opacity-5" style={{ background: 'linear-gradient(90deg, transparent, #C4956A 30%, #C4956A 70%, transparent)' }} />
      </div>

      <div className="container relative z-10 mx-auto px-6 pt-20 flex flex-col items-center text-center">
        {/* Eyebrow label */}
        <motion.span
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-[11px] uppercase tracking-[0.3em] text-[#C4956A] mb-6 font-sans font-medium"
        >
          Dra. Giovanna Gianotti · CROSP 176630
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.25 }}
          className="text-4xl md:text-6xl lg:text-7xl font-serif max-w-4xl leading-tight"
          style={{ color: '#F5EDE4' }}
        >
          Beleza que Transforma.<br />
          <span className="italic" style={{ color: '#C4956A' }}>Cuidado que Inspira.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.45 }}
          className="mt-6 text-base md:text-lg max-w-2xl font-sans font-light"
          style={{ color: 'rgba(245,237,228,0.75)' }}
        >
          Tratamentos estéticos de excelência para quem valoriza resultados reais e atendimento humanizado.
        </motion.p>

        {/* Thin divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-8 w-12 h-[1px]"
          style={{ background: '#C4956A' }}
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mt-8 flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
        >
          <a
            href="#contato"
            className="w-full sm:w-auto px-8 py-4 rounded text-sm uppercase tracking-wider font-medium transition-all hover:opacity-90 hover:shadow-lg"
            style={{ background: '#C4956A', color: '#fff' }}
          >
            Agendar Avaliação
          </a>
          <a
            href="#tratamentos"
            className="w-full sm:w-auto px-8 py-4 rounded text-sm uppercase tracking-wider font-medium transition-all hover:bg-white/5"
            style={{ border: '1px solid rgba(196,149,106,0.6)', color: '#C4956A' }}
          >
            Conhecer Tratamentos
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10 hidden sm:flex"
      >
        <span className="text-[10px] uppercase tracking-widest" style={{ color: 'rgba(196,149,106,0.7)' }}>Descubra</span>
        <div className="w-[1px] h-12 overflow-hidden relative" style={{ background: 'rgba(196,149,106,0.2)' }}>
          <motion.div
            animate={{ y: [0, 48] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: 'linear' }}
            className="w-full h-1/2 absolute top-0"
            style={{ background: '#C4956A' }}
          />
        </div>
      </motion.div>
    </section>
  );
}
