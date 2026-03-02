import { motion } from 'framer-motion'

export const Footer = () => {
    return (
        <footer className="bg-black py-20 px-8 border-t border-zinc-900 overflow-hidden relative">
            <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12 font-mono">
                <div className="text-center md:text-left">
                    <h3 className="text-4xl font-gothic text-zinc-800 hover:text-white transition-colors cursor-help">DIES IRAE</h3>
                    <p className="text-[10px] text-zinc-600 mt-2 uppercase tracking-[0.5em]">The Abyss is calling</p>
                </div>

                <div className="flex gap-16 text-[10px] text-zinc-500 uppercase tracking-[0.3em]">
                    <div className="flex flex-col gap-2">
                        <span className="text-zinc-700">Ref:</span>
                        <span>A123</span>
                        <span>3RF</span>
                    </div>
                    <div className="flex flex-col gap-2 text-right">
                        <span className="text-zinc-700">Status:</span>
                        <span className="text-blood animate-pulse">VOID_ACTIVE</span>
                        <span className="text-emergency">BY_S.BORGES</span>
                    </div>
                </div>

                <motion.div
                    animate={{ opacity: [0.3, 0.6, 0.3] }}
                    transition={{ duration: 3, repeat: Infinity }}
                    className="text-center md:text-right"
                >
                    <p className="text-xl font-gothic text-zinc-800">AY QUE MIEDO YO ME VOID</p>
                    <p className="text-[8px] text-zinc-700 mt-2">© 2026 | ALL RIGHTS RESERVED IN THE DARKNESS</p>
                </motion.div>
            </div>

            {/* Background glitch line */}
            <div className="absolute bottom-0 left-0 w-full h-1 bg-linear-to-r from-transparent via-blood to-transparent opacity-20 animate-pulse" />
        </footer>
    )
}
