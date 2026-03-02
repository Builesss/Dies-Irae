import { motion, useScroll, useTransform } from 'framer-motion'
import { CustomCursor } from './components/CustomCursor'
import { LocationReveal } from './components/LocationReveal'
import { ArtProtest } from './components/ArtProtest'
import { LogisticsTerminal } from './components/LogisticsTerminal'
import { Footer } from './components/Footer'

function App() {
    const { scrollYProgress } = useScroll()

    // Parallax for Hero
    const heroScale = useTransform(scrollYProgress, [0, 0.2], [1, 2])
    const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0])

    return (
        <div className="bg-black text-white min-h-screen selection:bg-blood selection:text-white relative">
            {/* Overlays */}
            <div className="grain" />
            <div className="scanlines" />
            <div className="vignette" />

            {/* Custom Cursor */}
            <CustomCursor />

            {/* Hero Section: The Descent */}
            <section className="relative h-screen flex items-center justify-center overflow-hidden">
                <motion.div
                    style={{ scale: heroScale, opacity: heroOpacity }}
                    className="text-center z-10"
                >
                    <h1 className="text-8xl md:text-[12rem] font-gothic tracking-tighter text-glow-blood mb-4 leading-none">
                        DIES IRAE
                    </h1>
                    <p className="text-xl font-mono tracking-[0.5em] text-emergency animate-pulse">
                        EL ARTE NO MUERE
                    </p>

                    <motion.button
                        whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(255, 0, 0, 0.5)' }}
                        whileTap={{ scale: 0.95 }}
                        className="mt-16 px-12 py-4 border border-blood text-blood font-gothic tracking-widest hover:bg-blood hover:text-white transition-all duration-300 animate-glitch"
                    >
                        INGRESAR AL ABISMO
                    </motion.button>
                </motion.div>

                {/* Abstract background elements */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="w-[80vw] h-[80vw] border-[1px] border-blood/20 rounded-full animate-spin-slow" />
                    <div className="absolute w-[60vw] h-[60vw] border-[1px] border-emergency/10 rounded-full animate-reverse-spin-slow" />
                </div>
            </section>

            {/* Manifesto Section */}
            <section className="min-h-screen flex items-center justify-center p-8 bg-black relative z-10">
                <div className="max-w-4xl w-full">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        className="space-y-12"
                    >
                        <div className="flex items-center gap-4">
                            <div className="h-0.5 w-24 bg-blood" />
                            <h2 className="text-4xl font-gothic tracking-widest">MANIFIESTO</h2>
                        </div>
                        <p className="text-3xl md:text-5xl font-mono leading-tight tracking-tighter">
                            INSPIRADO EN LAS CATACUMBAS DE PARÍS. <br />
                            UNA ATMÓSFERA DE <span className="text-blood animate-flicker">PROTESTA ARTÍSTICA</span>. <br />
                            RECUPERAMOS LOS ESPACIOS <br />
                            OLVIDADOS PARA DEVOLVERLE <br />
                            EL PULSO A LA CIUDAD.
                        </p>
                        <div className="flex justify-between items-end border-t border-zinc-900 pt-8">
                            <div className="text-[10px] uppercase font-mono tracking-[0.3em] text-zinc-500">
                                Ref: 01_MANIFESTO_2026
                            </div>
                            <div className="text-sm font-mono text-zinc-400 uppercase tracking-widest">
                                Por Santiago Borges
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Location Section */}
            <LocationReveal />

            {/* Art & Protest Section */}
            <ArtProtest />

            {/* Logistics Technical Terminal */}
            <LogisticsTerminal />

            {/* Footer: The Void */}
            <Footer />

            {/* Decorative vertical lines */}
            <div className="fixed left-8 top-0 bottom-0 w-[1px] bg-zinc-900/40 z-50 pointer-events-none" />
            <div className="fixed right-8 top-0 bottom-0 w-[1px] bg-zinc-900/40 z-50 pointer-events-none" />
        </div>
    )
}

export default App
