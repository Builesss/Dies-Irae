import { motion } from 'framer-motion'

export const LocationReveal = () => {
    return (
        <section className="relative min-h-[150vh] bg-black flex flex-col items-center justify-center overflow-hidden py-32">
            <div className="max-w-6xl w-full px-8 z-10">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16"
                >
                    <h2 className="text-6xl font-gothic text-blood text-glow-blood">LA CUNA</h2>
                    <p className="text-xl font-mono text-zinc-500 mt-4 uppercase tracking-widest">Hospital Mental de Bello | 31 de OCT</p>
                </motion.div>

                {/* Flashlight Reveal Area */}
                <div className="relative aspect-video w-full group overflow-hidden neon-border-blood rounded-sm">
                    {/* Main Image (Hidden by default or dark) */}
                    <div
                        className="absolute inset-0 bg-cover bg-center transition-all duration-300 group-hover:opacity-100 opacity-20 filter grayscale"
                        style={{ backgroundImage: 'url("/hospital.png")' }}
                    />

                    {/* Flashlight Mask Overlay (CSS based) */}
                    <div className="absolute inset-0 pointer-events-none transition-all duration-150 clip-flashlight bg-cover bg-center filter grayscale-0 contrast-125"
                        style={{ backgroundImage: 'url("/hospital.png")' }} />

                    <div className="absolute inset-0 flex items-center justify-center">
                        <p className="text-zinc-500 font-mono text-xs uppercase tracking-[1em] animate-pulse group-hover:hidden">DESCUBRE EL ABISMO</p>
                    </div>
                </div>

                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-16 font-mono text-sm leading-relaxed text-zinc-400"
                >
                    <p>
                        El evento se apodera de la estructura deshabitada del antiguo Hospital Mental de Bello.
                        Un espacio cargado de historia y susurros que se transforma en el epicentro de la cultura rave.
                    </p>
                    <p>
                        Cada edición de DIES IRAE busca rotar por edificaciones en desuso, recuperando el patrimonio arquitectónico
                        olvidado para convertirlo en centros temporales de expresión cultural y artística.
                    </p>
                </motion.div>
            </div>

            {/* Background decoration */}
            <div className="absolute top-0 right-0 w-1/3 h-full bg-linear-to-l from-blood/5 to-transparent pointer-events-none" />
        </section>
    )
}
