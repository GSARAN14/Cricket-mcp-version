import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Info, Calendar, MapPin, Users } from "lucide-react";

export default function AboutSection() {
    return (
        <section className="px-4 py-8 max-w-7xl mx-auto space-y-6">
            <div className="flex items-center gap-3 mb-2">
                <Info className="text-blue-600 h-7 w-7" />
                 <h2 className="text-3xl font-bold font-serif text-blue-600">About the Tournament</h2>
            </div>

            <div className="bg-gradient-to-br from-blue-100/50 via-indigo-50/50 to-blue-50 rounded-3xl p-6 md:p-8 space-y-8 shadow-sm border border-blue-100/20">
                <p className="text-slate-700 leading-relaxed text-lg max-w-5xl">
                    The South Zone Inter-University Women’s Cricket Tournament is being hosted, bringing together women cricketers from universities across South India. The event is being conducted to promote sportsmanship, teamwork, and competitive excellence. It provides a valuable platform for athletes to showcase their skills, gain exposure, and compete at a high level, fostering unity and the spirit of the game across the region.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Dates Card */}
                    <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100/50 flex items-center gap-4 hover:shadow-md transition-shadow">
                        <div className="bg-blue-50 h-12 w-12 rounded-xl flex items-center justify-center shrink-0">
                            <Calendar className="h-6 w-6 text-blue-600" />
                        </div>
                        <div>
                            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-1">Dates</p>
                            <p className="font-semibold text-slate-800 text-lg">Jan 26 - Feb 02, 2026</p>
                        </div>
                    </div>

                    {/* Host Card */}
                    <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100/50 flex items-center gap-4 hover:shadow-md transition-shadow">
                        <div className="bg-emerald-50 h-12 w-12 rounded-xl flex items-center justify-center shrink-0">
                            <MapPin className="h-6 w-6 text-emerald-600" />
                        </div>
                        <div>
                            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-1">Host</p>
                            <a 
                                href="https://maps.app.goo.gl/yLzZhXJ23XkQ2CA29" 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="font-semibold text-slate-800 text-lg hover:text-emerald-600 transition-colors block leading-tight"
                            >
                                KSRCT, Tiruchengode
                            </a>
                        </div>
                    </div>

                    {/* Teams Card */}
                    <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100/50 flex items-center gap-4 hover:shadow-md transition-shadow">
                        <div className="bg-purple-50 h-12 w-12 rounded-xl flex items-center justify-center shrink-0">
                            <Users className="h-6 w-6 text-purple-600" />
                        </div>
                        <div>
                            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-1">Teams</p>
                            <p className="font-semibold text-slate-800 text-lg">50+ Universities</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
