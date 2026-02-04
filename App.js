import React, { useState, useMemo } from 'react';
import { ArrowRight, ArrowLeft, CheckCircle2, RefreshCw, Beaker, Settings2 } from 'lucide-react';

const App = () => {
    const [activeTab, setActiveTab] = useState('fundamentals');
    const [kValue, setKValue] = useState(1.0);
    const [reactant, setReactant] = useState(1.0);
    const [product, setProduct] = useState(1.0);
    const [kHaber, setKHaber] = useState(0.5);
    const [n2, setN2] = useState(1.0);
    const [h2, setH2] = useState(1.0);
    const [nh3, setNh3] = useState(1.0);

    const MAX_CHART_VALUE = 5.0;
    const qFundamentals = useMemo(() => product / reactant, [reactant, product]);
    const qHaber = useMemo(() => Math.pow(nh3, 2) / (n2 * Math.pow(h2, 3)), [n2, h2, nh3]);
    const currentQ = activeTab === 'fundamentals' ? qFundamentals : qHaber;
    const currentK = activeTab === 'fundamentals' ? kValue : kHaber;

    const getDirection = () => {
        const diff = currentQ - currentK;
        if (Math.abs(diff) / currentK < 0.05) return 'EQUILIBRIUM';
        return currentQ > currentK ? 'REVERSE' : 'FORWARD';
    };

    const direction = getDirection();
    const reset = () => {
        if (activeTab === 'fundamentals') { setKValue(1.0); setReactant(1.0); setProduct(1.0); }
        else { setKHaber(0.5); setN2(1.0); setH2(1.0); setNh3(1.0); }
    };

    const qHeight = Math.min((currentQ / MAX_CHART_VALUE) * 100, 100);
    const kHeight = Math.min((currentK / MAX_CHART_VALUE) * 100, 100);

    return (
        <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans text-slate-800">
            <div className="max-w-5xl mx-auto space-y-6">
                <header className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <div className="p-3 bg-blue-600 rounded-xl text-white shadow-md shadow-blue-100"><Beaker size={28} /></div>
                            <div>
                                <h1 className="text-3xl font-bold text-slate-900">Reaction Simulator</h1>
                                <p className="text-slate-500 text-sm font-medium uppercase tracking-wider">
                                    {activeTab === 'fundamentals' ? 'Fundamentals: Q vs K' : 'Case Study: The Haber Process'}
                                </p>
                            </div>
                        </div>
                        <button onClick={reset} className="p-3 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-full transition-all"><RefreshCw size={24} /></button>
                    </div>
                </header>

                <div className="flex bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                    <button onClick={() => setActiveTab('fundamentals')} className={`flex-1 py-4 font-black text-base uppercase tracking-widest transition-all ${activeTab === 'fundamentals' ? 'bg-blue-50 text-blue-600 border-b-4 border-blue-600' : 'text-slate-400 hover:bg-slate-50'}`}>Fundamentals</button>
                    <button onClick={() => setActiveTab('haber')} className={`flex-1 py-4 font-black text-base uppercase tracking-widest transition-all ${activeTab === 'haber' ? 'bg-blue-50 text-blue-600 border-b-4 border-blue-600' : 'text-slate-400 hover:bg-slate-50'}`}>Haber Process</button>
                </div>

                <section className="bg-white rounded-2xl p-8 shadow-sm border border-slate-200">
                    <div className="flex flex-col md:flex-row items-stretch justify-between gap-12">
                        <div className="relative flex items-end justify-center gap-16 h-96 w-full md:w-1/2 bg-slate-50 rounded-xl border border-slate-100 p-8 pb-12 pt-16">
                            <div className="absolute top-4 left-8 text-slate-500 font-mono text-xs border border-slate-200 px-4 py-1.5 rounded-full bg-white shadow-sm">
                                <span className="font-bold text-slate-800 uppercase mr-2">Expression:</span> {activeTab === 'fundamentals' ? 'Q = [Prod] / [React]' : 'Q = [NH₃]² / ([N₂][H₂]³)'}
                            </div>
                            <div className="relative flex flex-col items-center w-24 h-[calc(100%-3rem)] justify-end">
                                <div className="absolute z-20 transition-all duration-500 ease-out flex flex-col items-center" style={{ bottom: `${qHeight}%`, transform: 'translateY(-10px)' }}>
                                    {activeTab === 'haber' && <div className="mb-2 text-[10px] font-black text-slate-600 whitespace-nowrap">N₂ + 3H₂ ⇌ 2NH₃</div>}
                                    <div className="bg-slate-800 text-white text-xs font-mono font-bold px-3 py-1 rounded shadow-md whitespace-nowrap">Q={currentQ > 99 ? '>99' : currentQ.toFixed(2)}</div>
                                    <div className="w-1 h-3 bg-slate-800/40" />
                                </div>
                                <div className={`w-full rounded-t-xl transition-all duration-500 ease-out shadow-lg border-b-0 ${direction === 'EQUILIBRIUM' ? 'bg-blue-500 shadow-blue-200' : currentQ > currentK ? 'bg-orange-500 shadow-orange-200' : 'bg-emerald-500 shadow-emerald-200'}`} style={{ height: `${qHeight}%` }} />
                                <div className="absolute -bottom-12 flex flex-col items-center"><span className="font-black text-3xl text-slate-700">Q</span></div>
                            </div>
                            <div className="relative flex flex-col items-center w-24 h-[calc(100%-3rem)] justify-end">
                                <div className="absolute z-10 pointer-events-none transition-all duration-500 ease-out flex flex-col items-center" style={{ bottom: `${kHeight}%`, transform: 'translateY(-10px)' }}>
                                    <span className="text-xs font-black text-blue-700 mb-1 bg-blue-50 px-2 py-0.5 rounded border border-blue-100">Goal: {currentK.toFixed(2)}</span>
                                    <div className="bg-blue-600 text-white text-[10px] font-black px-3 py-1 rounded shadow-md whitespace-nowrap animate-pulse">TARGET</div>
                                    <div className="w-1 h-3 bg-blue-600" />
                                </div>
                                <div className="w-full bg-slate-200 rounded-t-xl shadow-inner border-x border-t border-blue-400/30 transition-all duration-500 ease-out border-b-0" style={{ height: `${kHeight}%` }} />
                                <div className="absolute -bottom-12 flex flex-col items-center"><span className="font-black text-3xl text-blue-600/60">K</span></div>
                            </div>
                            <div className="absolute bottom-12 left-8 right-8 h-px bg-slate-300 z-10" />
                        </div>

                        <div className="flex flex-col items-center justify-center w-full md:w-1/2 space-y-4">
                            <h3 className="text-sm font-black uppercase tracking-[0.2em] text-slate-400 italic">Directional Analysis</h3>
                            <div className={`flex flex-col items-center p-8 rounded-[2rem] w-full h-full min-h-[320px] transition-all duration-500 border-2 ${direction === 'FORWARD' ? 'bg-emerald-50 text-emerald-600 border-emerald-200 shadow-emerald-100' : direction === 'REVERSE' ? 'bg-orange-50 text-orange-600 border-orange-200 shadow-orange-100' : 'bg-blue-50 text-blue-600 border-blue-200 border-dashed shadow-blue-50'} shadow-xl`}>
                                {direction === 'FORWARD' && (
                                    <div className="flex flex-col items-center w-full h-full justify-center text-center">
                                        <span className="text-4xl font-black mb-6 animate-pulse leading-none uppercase tracking-tighter">{currentQ < 0.01 ? 'ZERO PRODUCTS' : `Q < K`}</span>
                                        <div className="flex items-center justify-between w-full px-4 mb-6">
                                            <div className="flex flex-col items-center"><span className="text-xs font-black bg-emerald-200 px-3 py-1 rounded-full text-emerald-900 mb-2 italic">EXCESS</span><span className="font-bold text-xl text-slate-700">Reactants</span></div>
                                            <div className="flex flex-col items-center flex-1 mx-4"><ArrowRight size={72} strokeWidth={4} className="animate-bounce" /><span className="font-black text-lg tracking-[0.15em] mt-3">SHIFT RIGHT</span></div>
                                            <div className="flex flex-col items-center"><span className="text-xs font-black bg-slate-200 px-3 py-1 rounded-full text-slate-600 mb-2 uppercase italic">Making</span><span className="font-bold text-xl text-slate-700">Products</span></div>
                                        </div>
                                        <div className="mt-2 py-3 px-6 bg-white/80 rounded-2xl border border-emerald-100 w-full flex items-center justify-center gap-6">
                                            <span className="text-xs font-black text-emerald-800 font-mono">Rate_forward</span>
                                            <span className="text-3xl font-black text-emerald-600">{">"}</span>
                                            <span className="text-xs font-black text-slate-400 font-mono">Rate_reverse</span>
                                        </div>
                                    </div>
                                )}
                                {direction === 'REVERSE' && (
                                    <div className="flex flex-col items-center w-full h-full justify-center text-center">
                                        <span className="text-4xl font-black mb-6 animate-pulse leading-none uppercase tracking-tighter">{`Q > K`}</span>
                                        <div className="flex items-center justify-between w-full px-4 mb-6">
                                            <div className="flex flex-col items-center"><span className="text-xs font-black bg-slate-200 px-3 py-1 rounded-full text-slate-600 mb-2 uppercase italic">Making</span><span className="font-bold text-xl text-slate-700">Reactants</span></div>
                                            <div className="flex flex-col items-center flex-1 mx-4"><ArrowLeft size={72} strokeWidth={4} className="animate-bounce" /><span className="font-black text-lg tracking-[0.15em] mt-3">SHIFT LEFT</span></div>
                                            <div className="flex flex-col items-center"><span className="text-xs font-black bg-orange-200 px-3 py-1 rounded-full text-orange-900 mb-2 italic">EXCESS</span><span className="font-bold text-xl text-slate-700">Products</span></div>
                                        </div>
                                        <div className="mt-2 py-3 px-6 bg-white/80 rounded-2xl border border-orange-100 w-full flex items-center justify-center gap-6">
                                            <span className="text-xs font-black text-slate-400 font-mono">Rate_forward</span>
                                            <span className="text-3xl font-black text-orange-600">{"<"}</span>
                                            <span className="text-xs font-black text-orange-800 font-mono">Rate_reverse</span>
                                        </div>
                                    </div>
                                )}
                                {direction === 'EQUILIBRIUM' && (
                                    <div className="flex flex-col items-center justify-center h-full text-center">
                                        <span className="text-4xl font-black mb-6 tracking-tighter uppercase">Q ≈ K</span>
                                        <CheckCircle2 size={80} strokeWidth={2.5} className="mb-6 text-blue-500" />
                                        <span className="font-black text-2xl tracking-[0.1em] uppercase italic text-blue-900">Dynamic Equilibrium</span>
                                        <div className="mt-6 py-3 px-8 bg-blue-600 text-white rounded-full flex items-center gap-6 shadow-lg shadow-blue-200">
                                            <span className="text-xs font-black font-mono">Rate_forward</span>
                                            <span className="text-2xl font-black">=</span>
                                            <span className="text-xs font-black font-mono">Rate_reverse</span>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </section>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pb-12">
                    {activeTab === 'fundamentals' ? (
                        <>
                            <section className="bg-white rounded-2xl p-8 shadow-sm border border-slate-200 space-y-8">
                                <h2 className="font-black text-base text-slate-400 uppercase tracking-widest flex items-center gap-3"><Beaker size={20} /> CONCENTRATION (M)</h2>
                                <div className="space-y-8">
                                    {[
                                        { label: 'Reactant [R]', value: reactant, setter: setReactant, color: 'accent-emerald-600' },
                                        { label: 'Product [P]', value: product, setter: setProduct, color: 'accent-orange-600' },
                                    ].map((item) => (
                                        <div key={item.label} className="space-y-3">
                                            <div className="flex justify-between items-center">
                                                <span className="text-sm font-black text-slate-500 uppercase">{item.label}</span>
                                                <span className="text-3xl font-mono font-black text-slate-800">{item.value.toFixed(2)}</span>
                                            </div>
                                            <input type="range" min="0.1" max="5.0" step="0.1" value={item.value} onChange={(e) => item.setter(parseFloat(e.target.value))} className={`w-full appearance-none h-3 bg-slate-100 rounded-full cursor-pointer ${item.color}`} />
                                        </div>
                                    ))}
                                </div>
                            </section>
                            <section className="bg-white rounded-2xl p-8 shadow-sm border border-slate-200 border-l-[6px] border-l-blue-500 space-y-8">
                                <h2 className="font-black text-base text-blue-600 uppercase tracking-widest flex items-center gap-3"><Settings2 size={20} /> EQUILIBRIUM CONSTANT</h2>
                                <div className="space-y-4">
                                    <div className="flex justify-between items-center"><span className="text-sm font-black text-slate-500 uppercase">Target K</span><span className="text-4xl font-mono font-black text-blue-600">{kValue.toFixed(2)}</span></div>
                                    <input type="range" min="0.1" max="5.0" step="0.1" value={kValue} onChange={(e) => setKValue(parseFloat(e.target.value))} className="w-full appearance-none h-3 bg-blue-50 rounded-full cursor-pointer accent-blue-600" />
                                </div>
                            </section>
                        </>
                    ) : (
                            <>
                                <section className="bg-white rounded-2xl p-8 shadow-sm border border-slate-200 space-y-6">
                                    <h2 className="font-black text-base text-slate-400 uppercase tracking-widest">SPECIES MOLARITY</h2>
                                    <div className="space-y-5">
                                        {[
                                            { label: '[N₂] Nitrogen', value: n2, setter: setN2, color: 'accent-slate-700' },
                                            { label: '[H₂] Hydrogen', value: h2, setter: setH2, color: 'accent-emerald-600' },
                                            { label: '[NH₃] Ammonia', value: nh3, setter: setNh3, color: 'accent-orange-600' },
                                        ].map((item) => (
                                            <div key={item.label} className="space-y-2">
                                                <div className="flex justify-between items-center"><span className="text-xs font-black text-slate-500 uppercase tracking-tight">{item.label}</span><span className="text-2xl font-mono font-black text-slate-800">{item.value.toFixed(2)} M</span></div>
                                                <input type="range" min="0.1" max="4.0" step="0.1" value={item.value} onChange={(e) => item.setter(parseFloat(e.target.value))} className={`w-full appearance-none h-2.5 bg-slate-100 rounded-full cursor-pointer ${item.color}`} />
                                            </div>
                                        ))}
                                    </div>
                                </section>
                                <section className="bg-white rounded-2xl p-8 shadow-sm border border-slate-200 border-l-[6px] border-l-blue-500 space-y-6">
                                    <h2 className="font-black text-base text-blue-600 uppercase tracking-widest">TEMPERATURE EFFECT</h2>
                                    <div className="space-y-4">
                                        <div className="flex justify-between items-center"><span className="text-sm font-black text-slate-500 uppercase tracking-tight">System K</span><span className="text-4xl font-mono font-black text-blue-600">{kHaber.toFixed(2)}</span></div>
                                        <input type="range" min="0.01" max="2.0" step="0.01" value={kHaber} onChange={(e) => setKHaber(parseFloat(e.target.value))} className="w-full appearance-none h-3 bg-blue-50 rounded-full cursor-pointer accent-blue-600" />
                                    </div>
                                </section>
                            </>
                        )}
                </div>
            </div>
        </div>
    );
};

export default App;