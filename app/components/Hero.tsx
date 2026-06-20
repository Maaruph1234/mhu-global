"use client";

import { ArrowRight, Smartphone, TrendingUp, Zap, Lock, CreditCard, RefreshCw } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden flex items-center" style={{ background: "linear-gradient(135deg, #020b18 0%, #041529 40%, #071e3d 70%, #0a2a52 100%)" }}>

      {/* ── DIGITAL SKYLINE SVG ── */}
      <div className="absolute bottom-0 left-0 right-0 pointer-events-none" style={{ height: "65%" }}>
        <svg viewBox="0 0 1440 500" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg" className="absolute bottom-0 w-full h-full">
          <defs>
            {/* Building glow gradient */}
            <linearGradient id="bldA" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1a6fd4" stopOpacity="0.9"/>
              <stop offset="100%" stopColor="#0F52BA" stopOpacity="0.3"/>
            </linearGradient>
            <linearGradient id="bldB" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0d3f8f" stopOpacity="0.8"/>
              <stop offset="100%" stopColor="#071e3d" stopOpacity="0.2"/>
            </linearGradient>
            <linearGradient id="bldC" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2980d4" stopOpacity="0.7"/>
              <stop offset="100%" stopColor="#041529" stopOpacity="0.1"/>
            </linearGradient>
            {/* Data stream gradient */}
            <linearGradient id="streamUp" x1="0" y1="1" x2="0" y2="0">
              <stop offset="0%" stopColor="#4a9eff" stopOpacity="0"/>
              <stop offset="50%" stopColor="#4a9eff" stopOpacity="0.9"/>
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0"/>
            </linearGradient>
            <linearGradient id="streamDown" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#00d4ff" stopOpacity="0"/>
              <stop offset="50%" stopColor="#00d4ff" stopOpacity="0.7"/>
              <stop offset="100%" stopColor="#00d4ff" stopOpacity="0"/>
            </linearGradient>
            <filter id="glow">
              <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
              <feMerge><feMergeNode in="coloredBlur"/><feMergeNode in="SourceGraphic"/></feMerge>
            </filter>
            <filter id="softglow">
              <feGaussianBlur stdDeviation="6" result="coloredBlur"/>
              <feMerge><feMergeNode in="coloredBlur"/><feMergeNode in="SourceGraphic"/></feMerge>
            </filter>
          </defs>

          {/* === FAR BACKGROUND BUILDINGS (darkest) === */}
          <rect x="0"   y="320" width="60"  height="180" fill="url(#bldB)" opacity="0.4"/>
          <rect x="65"  y="290" width="45"  height="210" fill="url(#bldB)" opacity="0.3"/>
          <rect x="115" y="340" width="55"  height="160" fill="url(#bldB)" opacity="0.4"/>
          <rect x="175" y="270" width="40"  height="230" fill="url(#bldB)" opacity="0.3"/>
          <rect x="220" y="310" width="70"  height="190" fill="url(#bldB)" opacity="0.35"/>
          <rect x="295" y="260" width="50"  height="240" fill="url(#bldB)" opacity="0.3"/>
          <rect x="1100" y="300" width="65" height="200" fill="url(#bldB)" opacity="0.4"/>
          <rect x="1170" y="260" width="50" height="240" fill="url(#bldB)" opacity="0.3"/>
          <rect x="1225" y="320" width="80" height="180" fill="url(#bldB)" opacity="0.35"/>
          <rect x="1310" y="270" width="55" height="230" fill="url(#bldB)" opacity="0.3"/>
          <rect x="1370" y="310" width="70" height="190" fill="url(#bldB)" opacity="0.4"/>

          {/* === MID BUILDINGS === */}
          {/* Left cluster */}
          <rect x="30"  y="240" width="55"  height="260" fill="url(#bldA)" opacity="0.55"/>
          {/* windows */}
          <rect x="38" y="255" width="8" height="6" fill="#4a9eff" opacity="0.6"/>
          <rect x="52" y="255" width="8" height="6" fill="#4a9eff" opacity="0.4"/>
          <rect x="66" y="255" width="8" height="6" fill="#4a9eff" opacity="0.7"/>
          <rect x="38" y="270" width="8" height="6" fill="#4a9eff" opacity="0.3"/>
          <rect x="52" y="270" width="8" height="6" fill="#ffffff" opacity="0.5"/>
          <rect x="66" y="270" width="8" height="6" fill="#4a9eff" opacity="0.4"/>
          <rect x="38" y="285" width="8" height="6" fill="#4a9eff" opacity="0.5"/>
          <rect x="52" y="285" width="8" height="6" fill="#4a9eff" opacity="0.6"/>
          <rect x="66" y="285" width="8" height="6" fill="#4a9eff" opacity="0.3"/>
          <rect x="38" y="300" width="8" height="6" fill="#ffffff" opacity="0.4"/>
          <rect x="52" y="300" width="8" height="6" fill="#4a9eff" opacity="0.5"/>
          <rect x="66" y="300" width="8" height="6" fill="#4a9eff" opacity="0.6"/>

          <rect x="90"  y="200" width="70"  height="300" fill="url(#bldA)" opacity="0.6"/>
          {/* Tall tower windows */}
          <rect x="98" y="215" width="10" height="8" fill="#4a9eff" opacity="0.7"/>
          <rect x="115" y="215" width="10" height="8" fill="#ffffff" opacity="0.5"/>
          <rect x="132" y="215" width="10" height="8" fill="#4a9eff" opacity="0.4"/>
          <rect x="98" y="232" width="10" height="8" fill="#4a9eff" opacity="0.5"/>
          <rect x="115" y="232" width="10" height="8" fill="#4a9eff" opacity="0.6"/>
          <rect x="132" y="232" width="10" height="8" fill="#ffffff" opacity="0.7"/>
          <rect x="98" y="249" width="10" height="8" fill="#ffffff" opacity="0.4"/>
          <rect x="115" y="249" width="10" height="8" fill="#4a9eff" opacity="0.5"/>
          <rect x="132" y="249" width="10" height="8" fill="#4a9eff" opacity="0.6"/>
          <rect x="98" y="266" width="10" height="8" fill="#4a9eff" opacity="0.3"/>
          <rect x="115" y="266" width="10" height="8" fill="#ffffff" opacity="0.5"/>
          <rect x="132" y="266" width="10" height="8" fill="#4a9eff" opacity="0.7"/>

          <rect x="165" y="220" width="60"  height="280" fill="url(#bldA)" opacity="0.5"/>
          <rect x="230" y="250" width="50"  height="250" fill="url(#bldC)" opacity="0.55"/>
          <rect x="285" y="190" width="80"  height="310" fill="url(#bldA)" opacity="0.65"/>

          {/* Centre tall tower */}
          <rect x="650" y="100" width="90"  height="400" fill="url(#bldA)" opacity="0.7"/>
          {/* Antenna */}
          <rect x="692" y="70"  width="4"   height="32"  fill="#4a9eff" opacity="0.9" filter="url(#glow)"/>
          <circle cx="694" cy="68" r="4" fill="#00d4ff" opacity="1" filter="url(#glow)"/>
          {/* Tower windows grid */}
          {[0,1,2,3,4,5,6,7,8].map(row =>
            [0,1,2,3].map(col => (
              <rect key={`tw-${row}-${col}`}
                x={660 + col * 18} y={115 + row * 28}
                width="10" height="14"
                fill={Math.random() > 0.3 ? "#4a9eff" : "#ffffff"}
                opacity={0.3 + Math.random() * 0.5}
              />
            ))
          )}

          {/* Right cluster */}
          <rect x="1050" y="180" width="85"  height="320" fill="url(#bldA)" opacity="0.65"/>
          <rect x="1140" y="230" width="60"  height="270" fill="url(#bldC)" opacity="0.55"/>
          <rect x="1205" y="210" width="75"  height="290" fill="url(#bldA)" opacity="0.6"/>
          <rect x="1285" y="250" width="55"  height="250" fill="url(#bldA)" opacity="0.5"/>
          <rect x="1345" y="220" width="70"  height="280" fill="url(#bldC)" opacity="0.55"/>
          {/* Right tower windows */}
          {[0,1,2,3,4,5].map(row =>
            [0,1,2].map(col => (
              <rect key={`rw-${row}-${col}`}
                x={1060 + col * 22} y={195 + row * 32}
                width="13" height="18"
                fill="#4a9eff"
                opacity={0.2 + (((row + col) % 3) * 0.15)}
              />
            ))
          )}

          {/* === FOREGROUND BUILDINGS (brightest) === */}
          <rect x="0"   y="350" width="80"  height="150" fill="#0d3f8f" opacity="0.8"/>
          <rect x="350" y="300" width="100" height="200" fill="#0d3f8f" opacity="0.75"/>
          {/* Foreground windows */}
          <rect x="360" y="315" width="14" height="12" fill="#4a9eff" opacity="0.8"/>
          <rect x="382" y="315" width="14" height="12" fill="#ffffff" opacity="0.6"/>
          <rect x="404" y="315" width="14" height="12" fill="#4a9eff" opacity="0.7"/>
          <rect x="426" y="315" width="14" height="12" fill="#4a9eff" opacity="0.5"/>
          <rect x="360" y="338" width="14" height="12" fill="#ffffff" opacity="0.5"/>
          <rect x="382" y="338" width="14" height="12" fill="#4a9eff" opacity="0.8"/>
          <rect x="404" y="338" width="14" height="12" fill="#4a9eff" opacity="0.4"/>
          <rect x="426" y="338" width="14" height="12" fill="#ffffff" opacity="0.6"/>

          <rect x="990" y="320" width="90"  height="180" fill="#0d3f8f" opacity="0.75"/>
          <rect x="1360" y="330" width="80" height="170" fill="#0d3f8f" opacity="0.8"/>

          {/* === DATA STREAMS flowing up buildings === */}
          {/* Stream 1 - left tower */}
          <rect x="123" y="0" width="3" height="120" fill="url(#streamUp)" opacity="0.9" filter="url(#glow)">
            <animateTransform attributeName="transform" type="translate" values="0,500;0,-120" dur="2.2s" repeatCount="indefinite"/>
          </rect>
          <rect x="123" y="0" width="3" height="120" fill="url(#streamUp)" opacity="0.6" filter="url(#glow)">
            <animateTransform attributeName="transform" type="translate" values="0,500;0,-120" dur="2.2s" begin="1.1s" repeatCount="indefinite"/>
          </rect>

          {/* Stream 2 - centre tower */}
          <rect x="693" y="0" width="4" height="150" fill="url(#streamUp)" opacity="1" filter="url(#softglow)">
            <animateTransform attributeName="transform" type="translate" values="0,500;0,-150" dur="1.8s" repeatCount="indefinite"/>
          </rect>
          <rect x="693" y="0" width="4" height="150" fill="url(#streamDown)" opacity="0.7" filter="url(#glow)">
            <animateTransform attributeName="transform" type="translate" values="0,-150;0,500" dur="2.4s" begin="0.6s" repeatCount="indefinite"/>
          </rect>
          <rect x="686" y="0" width="2" height="80" fill="url(#streamUp)" opacity="0.8" filter="url(#glow)">
            <animateTransform attributeName="transform" type="translate" values="0,500;0,-80" dur="2.8s" begin="1.4s" repeatCount="indefinite"/>
          </rect>

          {/* Stream 3 - right cluster */}
          <rect x="1082" y="0" width="3" height="130" fill="url(#streamUp)" opacity="0.85" filter="url(#glow)">
            <animateTransform attributeName="transform" type="translate" values="0,500;0,-130" dur="2.0s" begin="0.3s" repeatCount="indefinite"/>
          </rect>
          <rect x="1082" y="0" width="3" height="130" fill="url(#streamDown)" opacity="0.5" filter="url(#glow)">
            <animateTransform attributeName="transform" type="translate" values="0,-130;0,500" dur="2.6s" begin="1.0s" repeatCount="indefinite"/>
          </rect>

          {/* Stream 4 - left mid */}
          <rect x="310" y="0" width="2" height="100" fill="url(#streamUp)" opacity="0.7" filter="url(#glow)">
            <animateTransform attributeName="transform" type="translate" values="0,500;0,-100" dur="3.0s" begin="0.8s" repeatCount="indefinite"/>
          </rect>

          {/* Stream 5 - far right */}
          <rect x="1220" y="0" width="2" height="100" fill="url(#streamUp)" opacity="0.7" filter="url(#glow)">
            <animateTransform attributeName="transform" type="translate" values="0,500;0,-100" dur="2.5s" begin="1.8s" repeatCount="indefinite"/>
          </rect>

          {/* === HORIZONTAL DATA LINES across buildings === */}
          <line x1="0" y1="380" x2="400" y2="380" stroke="#4a9eff" strokeWidth="0.5" opacity="0.2"/>
          <line x1="900" y1="350" x2="1440" y2="350" stroke="#4a9eff" strokeWidth="0.5" opacity="0.2"/>

          {/* Moving dot on horizontal line */}
          <circle cx="0" cy="380" r="2.5" fill="#00d4ff" opacity="0.9" filter="url(#glow)">
            <animate attributeName="cx" values="0;400" dur="3s" repeatCount="indefinite"/>
            <animate attributeName="opacity" values="0;1;1;0" dur="3s" repeatCount="indefinite"/>
          </circle>
          <circle cx="900" cy="350" r="2.5" fill="#00d4ff" opacity="0.9" filter="url(#glow)">
            <animate attributeName="cx" values="900;1440" dur="3.5s" begin="1s" repeatCount="indefinite"/>
            <animate attributeName="opacity" values="0;1;1;0" dur="3.5s" begin="1s" repeatCount="indefinite"/>
          </circle>

          {/* === BLINKING ROOFTOP LIGHTS === */}
          <circle cx="94"  cy="198" r="2.5" fill="#00d4ff" filter="url(#glow)">
            <animate attributeName="opacity" values="1;0.1;1" dur="1.8s" repeatCount="indefinite"/>
          </circle>
          <circle cx="694" cy="67"  r="5"   fill="#00d4ff" filter="url(#softglow)">
            <animate attributeName="opacity" values="1;0.2;1" dur="1.2s" repeatCount="indefinite"/>
          </circle>
          <circle cx="289" cy="188" r="2.5" fill="#4a9eff" filter="url(#glow)">
            <animate attributeName="opacity" values="0.2;1;0.2" dur="2.1s" repeatCount="indefinite"/>
          </circle>
          <circle cx="1092" cy="178" r="2.5" fill="#00d4ff" filter="url(#glow)">
            <animate attributeName="opacity" values="1;0.2;1" dur="1.5s" begin="0.7s" repeatCount="indefinite"/>
          </circle>
          <circle cx="1217" cy="208" r="2"   fill="#4a9eff" filter="url(#glow)">
            <animate attributeName="opacity" values="0.3;1;0.3" dur="2.4s" begin="1.2s" repeatCount="indefinite"/>
          </circle>

          {/* Ground glow line */}
          <rect x="0" y="495" width="1440" height="5" fill="url(#streamDown)" opacity="0.6"/>
        </svg>
      </div>

      {/* ── AMBIENT ORBS ── */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-10" style={{ background: "radial-gradient(circle, #1a6fd4, transparent 70%)" }}/>
        <div className="absolute top-1/3 right-1/4 w-80 h-80 rounded-full opacity-8" style={{ background: "radial-gradient(circle, #0F52BA, transparent 70%)" }}/>
        <div className="absolute bottom-1/3 left-1/2 w-64 h-64 rounded-full opacity-10" style={{ background: "radial-gradient(circle, #00d4ff, transparent 70%)" }}/>
      </div>

      {/* ── MAIN CONTENT ── */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-28 lg:py-0 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left: Copy */}
          <div>
            <h1 className="text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-[1.05] tracking-tight mb-6">
              Your Money,
              <br />
              <span style={{ background: "linear-gradient(90deg, #60b0ff, #a8d8ff)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                Your Control.
              </span>
            </h1>

            <p className="text-white/70 text-lg lg:text-xl leading-relaxed mb-10 max-w-lg">
              MHU is the secure, all-in-one financial platform built for Nigerians. Fund your
              wallet, pay bills, send money, and manage every naira — from one app.
            </p>

            {/* Download buttons */}
            <div id="download" className="flex flex-col sm:flex-row gap-4 mb-12">
              <a href="#" className="flex items-center justify-center gap-3 bg-white text-[#0F52BA] font-bold px-6 py-4 rounded-2xl hover:bg-blue-50 transition-colors shadow-xl shadow-black/30 group">
                <Smartphone className="w-5 h-5" />
                <div className="text-left">
                  <p className="text-[10px] text-[#0F52BA]/60 font-medium leading-none mb-0.5">Download on the</p>
                  <p className="text-sm font-bold leading-none">App Store</p>
                </div>
                <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
              </a>
              <a href="#" className="flex items-center justify-center gap-3 text-white font-bold px-6 py-4 rounded-2xl transition-all group"
                style={{ background: "rgba(255,255,255,0.07)", backdropFilter: "blur(16px)", border: "1px solid rgba(255,255,255,0.15)", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.1)" }}>
                <Smartphone className="w-5 h-5" />
                <div className="text-left">
                  <p className="text-[10px] text-white/60 font-medium leading-none mb-0.5">Get it on</p>
                  <p className="text-sm font-bold leading-none">Google Play</p>
                </div>
                <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>

            {/* Trust indicators */}
            <div className="flex items-center gap-6 flex-wrap">
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  {[...Array(4)].map((_, i) => (
                    <div key={i} className="w-7 h-7 rounded-full border-2 border-white/20 bg-gradient-to-br from-blue-300 to-blue-500" style={{ zIndex: 4 - i }}/>
                  ))}
                </div>
                <span className="text-white/70 text-sm">500K+ users</span>
              </div>
              <div className="w-px h-4 bg-white/20" />
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4 text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                </svg>
                <span className="text-white/70 text-sm">4.8 rating</span>
              </div>
              <div className="w-px h-4 bg-white/20" />
              <span className="text-white/70 text-sm"></span>
            </div>
          </div>

          {/* Right: Glassmorphism phone mockup */}
          <div className="flex justify-center lg:justify-end float-animation">
            <div className="relative">
              {/* Glow behind phone */}
              <div className="absolute inset-0 rounded-[48px] blur-3xl opacity-30" style={{ background: "radial-gradient(circle, #1a6fd4, transparent 70%)", transform: "scale(1.2)" }}/>

              {/* Phone frame */}
              <div className="relative w-64 lg:w-72 rounded-[48px] p-3 shadow-2xl"
                style={{ background: "rgba(255,255,255,0.06)", backdropFilter: "blur(20px)", border: "1px solid rgba(255,255,255,0.15)", boxShadow: "0 32px 80px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.15)" }}>
                {/* Screen */}
                <div className="bg-white rounded-[38px] overflow-hidden" style={{ minHeight: "540px" }}>
                  {/* App header */}
                  <div className="px-5 pt-3 pb-5" style={{ background: "linear-gradient(135deg, #0F52BA, #1a6fd4)" }}>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-white/80 text-xs font-medium">9:41</span>
                      <div className="w-20 h-5 bg-gray-900 rounded-full" />
                      <div className="flex gap-1">
                        {[...Array(3)].map((_, i) => (
                          <div key={i} className="w-1 h-2.5 bg-white/80 rounded-sm" />
                        ))}
                      </div>
                    </div>
                    <div>
                      <p className="text-white/60 text-[10px] mb-1">Total Balance</p>
                      <p className="text-white text-2xl font-bold">₦ 125,400.00</p>
                      <div className="flex items-center gap-1 mt-1">
                        <TrendingUp className="w-3 h-3 text-green-300" />
                        <span className="text-green-300 text-[10px]">+12.4% this month</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-4">
                    {/* Quick actions */}
                    <div className="grid grid-cols-4 gap-2 mb-5">
                      {[
                        { icon: ArrowRight, label: "Send",   color: "bg-blue-50 text-[#0F52BA]" },
                        { icon: CreditCard, label: "Fund",   color: "bg-green-50 text-green-600" },
                        { icon: RefreshCw,  label: "Bills",  color: "bg-purple-50 text-purple-600" },
                        { icon: Smartphone, label: "Airtime",color: "bg-orange-50 text-orange-600" },
                      ].map((a) => (
                        <div key={a.label} className="flex flex-col items-center gap-1.5">
                          <div className={`w-10 h-10 rounded-2xl ${a.color} flex items-center justify-center`}>
                            <a.icon className="w-4 h-4" />
                          </div>
                          <span className="text-gray-500 text-[9px] font-medium">{a.label}</span>
                        </div>
                      ))}
                    </div>

                    {/* Transactions */}
                    <p className="text-gray-500 text-[10px] font-semibold uppercase tracking-wider mb-3">Recent</p>
                    <div className="space-y-3">
                      {[
                        { name: "Electricity Bill", amount: "-₦5,000",  color: "bg-red-50 text-red-500",   time: "2h ago" },
                        { name: "Wallet Funding",   amount: "+₦50,000", color: "bg-green-50 text-green-600", time: "5h ago" },
                        { name: "Data Bundle",      amount: "-₦2,000",  color: "bg-orange-50 text-orange-500", time: "1d ago" },
                      ].map((tx) => (
                        <div key={tx.name} className="flex items-center justify-between">
                          <div className="flex items-center gap-2.5">
                            <div className={`w-7 h-7 rounded-xl ${tx.color} flex items-center justify-center`}>
                              <div className="w-2 h-2 rounded-full bg-current opacity-60" />
                            </div>
                            <div>
                              <p className="text-gray-700 text-[10px] font-semibold leading-none">{tx.name}</p>
                              <p className="text-gray-400 text-[9px] mt-0.5">{tx.time}</p>
                            </div>
                          </div>
                          <span className={`text-[10px] font-bold ${tx.amount.startsWith("+") ? "text-green-600" : "text-red-500"}`}>
                            {tx.amount}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating glassmorphism stat pills */}
              <div className="absolute -left-28 top-1/4 hidden lg:block float-animation-delay">
                <div className="rounded-2xl px-4 py-3 shadow-xl"
                  style={{ background: "rgba(255,255,255,0.08)", backdropFilter: "blur(16px)", border: "1px solid rgba(255,255,255,0.15)" }}>
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: "rgba(74,200,74,0.2)" }}>
                      <TrendingUp className="w-4 h-4 text-green-400" />
                    </div>
                    <div>
                      <p className="text-white/60 text-[10px] font-medium uppercase tracking-wider">Transactions</p>
                      <p className="text-white text-sm font-bold">1M+ Daily</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="absolute -right-24 top-1/2 hidden lg:block float-animation">
                <div className="rounded-2xl px-4 py-3 shadow-xl"
                  style={{ background: "rgba(255,255,255,0.08)", backdropFilter: "blur(16px)", border: "1px solid rgba(255,255,255,0.15)" }}>
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: "rgba(74,158,255,0.2)" }}>
                      <Zap className="w-4 h-4 text-blue-300" />
                    </div>
                    <div>
                      <p className="text-white/60 text-[10px] font-medium uppercase tracking-wider">Speed</p>
                      <p className="text-white text-sm font-bold">Under 5 sec</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="absolute -left-24 bottom-1/4 hidden lg:block" style={{ animation: "float 6s ease-in-out 1s infinite" }}>
                <div className="rounded-2xl px-4 py-3 shadow-xl"
                  style={{ background: "rgba(255,255,255,0.08)", backdropFilter: "blur(16px)", border: "1px solid rgba(255,255,255,0.15)" }}>
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: "rgba(255,215,74,0.2)" }}>
                      <Lock className="w-4 h-4 text-yellow-300" />
                    </div>
                    <div>
                      <p className="text-white/60 text-[10px] font-medium uppercase tracking-wider">Security</p>
                      <p className="text-white text-sm font-bold">256-bit AES</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0 z-10">
        <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 80L1440 80L1440 20C1200 60 960 80 720 60C480 40 240 0 0 20L0 80Z" fill="white"/>
        </svg>
      </div>
    </section>
  );
}
