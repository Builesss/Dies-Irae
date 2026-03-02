import { motion } from 'framer-motion'
import { Terminal as TerminalIcon, ShieldCheck, Zap, Waves, Volume2 } from 'lucide-react'

const dataLines = [
    { icon: ShieldCheck, label: 'PERMISOS', value: 'SECRETARÍA DE CULTURA / BOMBEROS / RIESGO' },
    { icon: Waves, label: 'AMBIENTAL', value: 'GESTIÓN DE RUIDO Y RESIDUOS APROBADA' },
    { icon: Zap, label: 'LOGÍSTICA', value: 'RIDER TÉCNICO COMPLETO / ESCENOGRAFÍA INDUSTRIAL' },
    { icon: Volume2, label: 'DERECHOS', value: 'LICENCIAS SAYCO & ACINPRO VIGENTES' },
]

export const LogisticsTerminal = () => {
    return (
        <section className="min-h-screen bg-black flex flex-col items-center justify-center py-32 px-8">
            <div className="max-w-4xl w-full border border-zinc-900 bg-zinc-950/50 p-8 rounded-sm shadow-2xl relative overflow-hidden group">
                {/* Terminal Header */}
                <div className="flex items-center justify-between border-b border-zinc-900 pb-4 mb-8">
                    <div className="flex items-center gap-2">
                        <TerminalIcon size={16} className="text-emergency" />
                        <span className="text-xs font-mono text-zinc-500 uppercase tracking-widest">System Logistics Terminal v1.0.3</span>
                    </div>
                    <div className="flex gap-2">
                        <div className="w-2 h-2 rounded-full bg-zinc-800" />
                        <div className="w-2 h-2 rounded-full bg-zinc-800" />
                        <div className="w-2 h-2 rounded-full bg-emergency/50 animate-pulse" />
                    </div>
                </div>

                {/* Terminal Body */}
                <div className="space-y-6 font-mono">
                    {dataLines.map((line, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className="flex flex-col md:flex-row md:items-center gap-4 group"
                        >
                            <div className="flex items-center gap-3 w-48">
                                <line.icon size={14} className="text-zinc-600 group-hover:text-blood transition-colors" />
                                <span className="text-xs text-zinc-500 uppercase tracking-tighter">{line.label}</span>
                            </div>
                            <div className="flex-1 overflow-hidden">
                                <p className="text-sm md:text-base text-zinc-300 group-hover:text-white transition-colors border-b border-zinc-900/50 pb-2">
                                    <span className="mr-4 text-emergency">{'>_'}</span>
                                    {line.value}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Technical Footer */}
                <div className="mt-12 pt-8 border-t border-zinc-900 flex justify-between items-end opacity-40 group-hover:opacity-80 transition-opacity">
                    <div>
                        <p className="text-[10px] font-mono uppercase tracking-[0.3em]">Status: Verified Access</p>
                        <p className="text-[10px] font-mono uppercase tracking-[0.3em]">Protocol: DIES_IRAE_2026</p>
                    </div>
                    <div className="text-right">
                        <p className="text-[10px] font-mono uppercase tracking-[0.3em]">Encryption: Active</p>
                        <p className="text-[10px] font-mono uppercase tracking-[0.3em]">Origin: S.Borges</p>
                    </div>
                </div>

                {/* Decorative Grid on terminal */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,255,255,0.02)_0%,transparent_100%)] pointer-events-none" />
            </div>
        </section>
    )
}
