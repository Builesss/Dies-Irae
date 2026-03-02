import { motion } from 'framer-motion'
import { Tent, Music, Paintbrush, Activity } from 'lucide-react'

const pillars = [
    { id: '01', title: 'GRAFFITI', icon: Paintbrush, desc: 'Recuperación visual del entorno urbano.' },
    { id: '02', title: 'BAILE', icon: Activity, desc: 'Expresión corporal sin fronteras ni juicios.' },
    { id: '03', title: 'MÚSICA', icon: Music, desc: 'Frecuencias industriales que rompen el silencio.' },
    { id: '04', title: 'PROTESTA', icon: Tent, desc: 'Exigencia pacífica de inversión en el arte.' },
]

export const ArtProtest = () => {
    return (
        <section className="min-h-screen bg-black flex flex-col items-center justify-center py-32 px-8">
            <div className="max-w-6xl w-full">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-6xl font-gothic text-emergency text-glow-emergency mb-8">PILARES DEL ABISMO</h2>
                        <div className="grid grid-cols-2 gap-4">
                            {pillars.map((p) => (
                                <motion.div
                                    key={p.id}
                                    whileHover={{ scale: 1.05 }}
                                    className="p-6 border border-zinc-900 bg-zinc-950 hover:border-emergency/50 transition-colors group cursor-crosshair"
                                >
                                    <p className="text-xs font-mono text-zinc-600 group-hover:text-emergency transition-colors">{p.id}</p>
                                    <p className="text-xl font-gothic mt-2">{p.title}</p>
                                    <p className="text-xs font-mono text-zinc-500 mt-2 opacity-0 group-hover:opacity-100 transition-opacity uppercase">{p.desc}</p>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="aspect-square bg-zinc-900/50 p-4 border border-zinc-800 relative group overflow-hidden"
                    >
                        <div
                            className="absolute inset-0 bg-cover bg-center grayscale group-hover:grayscale-0 transition-all duration-700"
                            style={{ backgroundImage: 'url("/art_grid.png")' }}
                        />
                        <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-colors duration-700" />
                        <div className="relative z-10 p-8 flex flex-col justify-end h-full">
                            <p className="text-xs font-mono text-emergency tracking-[0.5em] mb-2">PROXIMAMENTE</p>
                            <h3 className="text-4xl font-gothic uppercase">Revolución Cultural</h3>
                        </div>
                    </motion.div>
                </div>

                <div className="mt-32 p-12 border-l-2 border-blood bg-linear-to-r from-blood/10 to-transparent">
                    <p className="text-3xl font-mono italic text-zinc-300">
                        "Es una labor de protesta pacífica hacia el estado para invertir más en el área de las artes."
                    </p>
                </div>
            </div>
        </section>
    )
}
