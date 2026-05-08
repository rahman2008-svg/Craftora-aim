import { Template } from '../types';

export const DEMO_TEMPLATES: Template[] = [
  {
    id: 'startup-modern',
    name: 'Neo Startup',
    category: 'startup',
    keywords: ['startup', 'modern', 'tech', 'saas', 'dark', 'clean'],
    description: 'A futuristic landing page for tech giants.',
    html: `
<div class="min-h-screen bg-slate-950 text-white font-sans">
  <nav class="flex items-center justify-between px-8 py-6 border-b border-slate-800">
    <div class="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">LUMIX</div>
    <div class="space-x-8 hidden md:flex text-sm font-medium text-slate-400">
      <a href="#" class="hover:text-white transition">Product</a>
      <a href="#" class="hover:text-white transition">Features</a>
      <a href="#" class="hover:text-white transition">Pricing</a>
    </div>
    <button class="bg-blue-600 hover:bg-blue-500 px-5 py-2 rounded-full text-sm font-semibold transition shadow-lg shadow-blue-500/20">Get Started</button>
  </nav>

  <main class="max-w-6xl mx-auto px-8 py-24 text-center">
    <div class="inline-block px-4 py-1 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400 text-xs font-bold uppercase tracking-wider mb-8">Next Generation Platform</div>
    <h1 class="text-6xl md:text-7xl font-extrabold tracking-tight mb-8 leading-tight">
      Build your future <br/> <span class="text-slate-500">with Intelligence.</span>
    </h1>
    <p class="text-lg text-slate-400 max-w-2xl mx-auto mb-12">
      The most advanced platform for building responsive, AI-powered applications in minutes. Scale your business with the speed of light.
    </p>
    <div class="flex flex-col sm:flex-row items-center justify-center gap-4">
      <button class="w-full sm:w-auto bg-white text-slate-950 px-8 py-4 rounded-xl font-bold hover:bg-slate-100 transition shadow-xl">Start Building Free</button>
      <button class="w-full sm:w-auto bg-slate-900 text-white px-8 py-4 rounded-xl font-bold border border-slate-800 hover:bg-slate-800 transition">Watch Demo</button>
    </div>

    <div class="mt-32 grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
      <div class="p-8 rounded-3xl bg-slate-900/50 border border-slate-800 hover:border-blue-500/50 transition duration-500 group">
        <div class="w-12 h-12 bg-blue-500/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition">⚡</div>
        <h3 class="text-xl font-bold mb-3">Lightning Fast</h3>
        <p class="text-slate-400 text-sm leading-relaxed">Experience zero latency and hyper-fast generation speeds that keep you ahead of the competition.</p>
      </div>
      <div class="p-8 rounded-3xl bg-slate-900/50 border border-slate-800 hover:border-purple-500/50 transition duration-500 group">
        <div class="w-12 h-12 bg-purple-500/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition">🛡️</div>
        <h3 class="text-xl font-bold mb-3">Military Grade</h3>
        <p class="text-slate-400 text-sm leading-relaxed">Security is our priority. Every deployment is encrypted and protected by advanced protocols.</p>
      </div>
      <div class="p-8 rounded-3xl bg-slate-900/50 border border-slate-800 hover:border-emerald-500/50 transition duration-500 group">
        <div class="w-12 h-12 bg-emerald-500/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition">🔮</div>
        <h3 class="text-xl font-bold mb-3">AI Powered</h3>
        <p class="text-slate-400 text-sm leading-relaxed">Our neural networks automatically optimize your site for conversion and performance.</p>
      </div>
    </div>
  </main>
</div>
`,
    css: ``,
    js: ``,
  },
  {
    id: 'portfolio-minimal',
    name: 'Minimalist Portfolio',
    category: 'portfolio',
    keywords: ['portfolio', 'minimal', 'clean', 'white', 'design', 'personal'],
    description: 'Clean and elegant portfolio for designers.',
    html: `
<div class="min-h-screen bg-white text-zinc-900 font-sans p-8 md:p-16">
  <header class="flex justify-between items-center mb-32">
    <div class="text-lg font-medium tracking-tighter italic">John Doe.</div>
    <nav class="space-x-8 text-sm font-light uppercase tracking-widest text-zinc-500">
      <a href="#" class="hover:text-zinc-900 transition">Work</a>
      <a href="#" class="hover:text-zinc-900 transition">About</a>
      <a href="#" class="hover:text-zinc-900 transition">Contact</a>
    </nav>
  </header>

  <main class="max-w-4xl">
    <h1 class="text-5xl md:text-7xl font-medium tracking-tight mb-12 leading-[1.1]">
      Creative director & <br/> designer based in London.
    </h1>
    <p class="text-xl md:text-2xl text-zinc-500 font-light max-w-2xl mb-32 leading-relaxed">
      Helping brands tell their stories through meaningful digital experiences and elegant visual systems.
    </p>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-16">
      <div class="space-y-6">
        <div class="aspect-[4/5] bg-zinc-100 rounded-lg overflow-hidden group">
          <div class="w-full h-full bg-gradient-to-tr from-zinc-200 to-zinc-50 group-hover:scale-105 transition duration-700"></div>
        </div>
        <div>
          <h3 class="text-lg font-medium">Urban Architecture</h3>
          <p class="text-sm text-zinc-500 font-light">Brand Identity, Website</p>
        </div>
      </div>
      <div class="space-y-6 pt-12">
        <div class="aspect-[4/5] bg-zinc-100 rounded-lg overflow-hidden group">
          <div class="w-full h-full bg-gradient-to-bl from-zinc-200 to-zinc-50 group-hover:scale-105 transition duration-700"></div>
        </div>
        <div>
          <h3 class="text-lg font-medium">Ethereal Motion</h3>
          <p class="text-sm text-zinc-500 font-light">3D Motion, Creative Direction</p>
        </div>
      </div>
    </div>
  </main>
</div>
`,
    css: ``,
    js: ``,
  },
  {
    id: 'ecommerce-fashion',
    name: 'Vogue Shop',
    category: 'ecommerce',
    keywords: ['ecommerce', 'shop', 'fashion', 'luxury', 'luxury', 'minimal'],
    description: 'A premium fashion store experience.',
    html: `
<div class="min-h-screen bg-[#fafafa] text-zinc-900 font-serif">
  <div class="bg-black text-white text-[10px] py-2 text-center uppercase tracking-[0.2em]">Free shipping on all orders over $200</div>
  
  <nav class="flex items-center justify-between px-8 py-8 border-b border-zinc-200 sticky top-0 bg-white/80 backdrop-blur-md z-50">
    <div class="flex gap-6 text-[11px] uppercase tracking-widest font-sans font-medium">
      <a href="#" class="hover:opacity-50 transition">New</a>
      <a href="#" class="hover:opacity-50 transition">Men</a>
      <a href="#" class="hover:opacity-50 transition">Women</a>
    </div>
    <div class="text-2xl font-bold uppercase tracking-[0.4em] translate-x-4">VOGUE</div>
    <div class="flex gap-6 text-[11px] uppercase tracking-widest font-sans font-medium">
      <a href="#" class="hover:opacity-50 transition">Search</a>
      <a href="#" class="hover:opacity-50 transition">Bag (0)</a>
    </div>
  </nav>

  <section class="relative h-[80vh] bg-zinc-200 overflow-hidden">
    <div class="absolute inset-0 bg-gradient-to-b from-transparent to-black/30"></div>
    <div class="absolute inset-0 flex flex-col items-center justify-center text-white text-center p-8">
      <h2 class="text-sm uppercase tracking-[0.6em] mb-4 font-sans">Summer 2024</h2>
      <h1 class="text-7xl md:text-9xl mb-8 leading-none">The Essence <br/> of Light</h1>
      <button class="bg-white text-black px-12 py-4 text-xs uppercase tracking-widest font-sans font-bold hover:bg-black hover:text-white transition duration-500">Explore Collection</button>
    </div>
  </section>

  <main class="max-w-7xl mx-auto px-8 py-24">
    <div class="flex justify-between items-end mb-16">
      <h2 class="text-4xl italic">New Arrivals</h2>
      <a href="#" class="text-xs uppercase tracking-widest border-b border-black pb-1 font-sans font-bold">View All</a>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-4 gap-8 font-sans">
      <div class="group cursor-pointer">
        <div class="aspect-[3/4] bg-zinc-100 mb-4 overflow-hidden">
           <div class="w-full h-full bg-gradient-to-t from-zinc-200 to-zinc-50 group-hover:scale-105 transition duration-700"></div>
        </div>
        <h3 class="text-xs uppercase tracking-widest font-bold mb-1">Tailored Linen Blazer</h3>
        <p class="text-sm text-zinc-500">$340.00</p>
      </div>
      <div class="group cursor-pointer">
        <div class="aspect-[3/4] bg-zinc-100 mb-4 overflow-hidden">
           <div class="w-full h-full bg-gradient-to-b from-zinc-200 to-zinc-50 group-hover:scale-105 transition duration-700"></div>
        </div>
        <h3 class="text-xs uppercase tracking-widest font-bold mb-1">Silk Slip Dress</h3>
        <p class="text-sm text-zinc-500">$280.00</p>
      </div>
      <div class="group cursor-pointer">
        <div class="aspect-[3/4] bg-zinc-100 mb-4 overflow-hidden">
           <div class="w-full h-full bg-gradient-to-r from-zinc-200 to-zinc-100 group-hover:scale-105 transition duration-700"></div>
        </div>
        <h3 class="text-xs uppercase tracking-widest font-bold mb-1">Cashmere Knit Pollo</h3>
        <p class="text-sm text-zinc-500">$195.00</p>
      </div>
      <div class="group cursor-pointer">
        <div class="aspect-[3/4] bg-zinc-100 mb-4 overflow-hidden">
           <div class="w-full h-full bg-gradient-to-l from-zinc-200 to-zinc-50 group-hover:scale-105 transition duration-700"></div>
        </div>
        <h3 class="text-xs uppercase tracking-widest font-bold mb-1">Pleated Cotton Trousers</h3>
        <p class="text-sm text-zinc-500">$220.00</p>
      </div>
    </div>
  </main>
</div>
`,
    css: ``,
    js: ``,
  },
  {
    id: 'restaurant-luxury',
    name: 'Maison Gastronomie',
    category: 'restaurant',
    keywords: ['restaurant', 'food', 'luxury', 'gold', 'elegant', 'dining'],
    description: 'Sophisticated fine dining website.',
    html: `
<div class="min-h-screen bg-[#0c0c0c] text-[#d4af37] font-serif">
  <div class="h-screen relative flex items-center justify-center">
    <div class="absolute inset-0 bg-cover bg-center opacity-40 mix-blend-overlay" style="background-image: url('https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=2070')"></div>
    <div class="absolute inset-0 bg-gradient-to-b from-transparent via-[#0c0c0c]/80 to-[#0c0c0c]"></div>
    
    <div class="relative z-10 text-center px-6">
      <h1 class="text-7xl md:text-9xl mb-6 font-light uppercase tracking-[0.2em] text-[#f1e4bc]">Maison</h1>
      <p class="text-lg md:text-xl italic text-white/70 mb-12 flex items-center justify-center gap-4">
        <span class="w-12 h-px bg-[#d4af37]"></span>
        L'Art de Vivre
        <span class="w-12 h-px bg-[#d4af37]"></span>
      </p>
      <button class="border border-[#d4af37] text-[#d4af37] px-12 py-4 uppercase tracking-[0.3em] text-xs hover:bg-[#d4af37] hover:text-black transition duration-700">Reserve a Table</button>
    </div>

    <nav class="absolute top-0 w-full flex justify-between p-12 items-center text-xs uppercase tracking-[0.4em] font-sans">
      <div class="flex gap-12">
        <a href="#" class="hover:text-white transition">Menu</a>
        <a href="#" class="hover:text-white transition">Private</a>
      </div>
      <div class="text-2xl font-bold tracking-[0.6em]">M</div>
      <div class="flex gap-12 text-right">
        <a href="#" class="hover:text-white transition">Story</a>
        <a href="#" class="hover:text-white transition">Contact</a>
      </div>
    </nav>
  </div>

  <section class="max-w-5xl mx-auto py-32 px-12 text-center">
    <h2 class="text-sm uppercase tracking-[0.5em] mb-12">Gastronomic Experience</h2>
    <p class="text-2xl md:text-4xl leading-relaxed text-white/90 italic font-light">
      "Creation is a journey into the unexpected. Each dish is a story, a memory, a moment captured in time."
    </p>
    <div class="mt-16 text-sm text-[#d4af37] italic font-sans">— Chef Emmanuel Laurent</div>
  </section>
</div>
`,
    css: ``,
    js: ``,
  },
  {
    id: 'agency-modern',
    name: 'Pixel Agency',
    category: 'agency',
    keywords: ['agency', 'creative', 'studio', 'modern', 'bold', 'design'],
    description: 'A punchy and bold creative agency site.',
    html: `
<div class="min-h-screen bg-white text-black font-sans overflow-hidden">
  <div class="grid grid-cols-12 min-h-screen">
    <div class="col-span-1 border-r border-black/5 flex flex-col items-center py-12 justify-between">
      <div class="font-black text-2xl tracking-tighter">P.</div>
      <div class="rotate-[-90deg] origin-center whitespace-nowrap text-[10px] uppercase tracking-[0.4em] font-bold opacity-30 italic">Creative Excellence 2024</div>
    </div>
    <div class="col-span-11 flex flex-col">
       <nav class="flex justify-between items-center px-12 py-10">
         <div class="flex gap-12 text-xs uppercase tracking-widest font-black">
           <a href="#" class="hover:line-through transition">Work</a>
           <a href="#" class="hover:line-through transition">About</a>
           <a href="#" class="hover:line-through transition">Contact</a>
         </div>
         <button class="bg-black text-white px-8 py-3 text-xs uppercase tracking-widest font-black rounded-full hover:bg-zinc-800 transition">Start Project</button>
       </nav>

       <div class="flex-1 px-12 flex flex-col justify-center">
         <h1 class="text-[12vw] font-black leading-[0.85] tracking-tighter uppercase mb-12">
            We build <br/> <span class="bg-gradient-to-r from-orange-400 to-rose-400 bg-clip-text text-transparent">Digital</span> <br/> Icons.
         </h1>
         <div class="flex justify-between items-end max-w-5xl">
           <p class="text-xl max-w-md font-medium text-zinc-500">Transforming ambitious brands into cultural landmarks through strategy, design, and code.</p>
           <div class="w-24 h-24 rounded-full border-2 border-black flex items-center justify-center animate-spin-slow">
              <svg viewBox="0 0 100 100" class="w-16 h-16">
                 <path id="circlePath" d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" fill="none" />
                 <text font-size="12" font-weight="bold">
                    <textPath xlink:href="#circlePath">SCROLL DOWN • VIEW PROJECTS •</textPath>
                 </text>
              </svg>
           </div>
         </div>
       </div>
    </div>
  </div>
</div>
`,
    css: `
@keyframes spin-slow {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
.animate-spin-slow { animation: spin-slow 10s linear infinite; }
`,
    js: ``,
  },
  {
    id: 'dashboard-clean',
    name: 'Streamline',
    category: 'dashboard',
    keywords: ['dashboard', 'admin', 'clean', 'analytics', 'saas', 'data'],
    description: 'Minimal SaaS admin panel.',
    html: `
<div class="min-h-screen bg-[#F8F9FA] text-slate-800 font-sans flex">
  <aside class="w-64 border-r border-slate-200 bg-white p-6 hidden md:flex flex-col">
    <div class="flex items-center gap-3 mb-12">
      <div class="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-bold">S</div>
      <span class="font-bold text-xl tracking-tight">Streamline</span>
    </div>
    <nav class="space-y-1 mb-auto">
      <a href="#" class="flex items-center gap-3 p-3 bg-indigo-50 text-indigo-700 rounded-xl font-bold text-sm">Dashboard</a>
      <a href="#" class="flex items-center gap-3 p-3 text-slate-400 hover:text-slate-600 transition text-sm">Analytics</a>
      <a href="#" class="flex items-center gap-3 p-3 text-slate-400 hover:text-slate-600 transition text-sm">Sales</a>
      <a href="#" class="flex items-center gap-3 p-3 text-slate-400 hover:text-slate-600 transition text-sm">Users</a>
    </nav>
    <div class="p-4 bg-slate-900 rounded-2xl text-white">
      <p class="text-xs font-bold opacity-60 mb-2 uppercase">Pro Plan</p>
      <p class="text-sm mb-4">You are using 85% of your quota.</p>
      <button class="w-full py-2 bg-indigo-600 rounded-lg text-xs font-bold">Upgrade Now</button>
    </div>
  </aside>

  <main class="flex-1 p-8">
     <header class="flex justify-between items-center mb-8">
       <h1 class="text-2xl font-bold tracking-tight">Overview</h1>
       <div class="flex items-center gap-4">
         <div class="w-40 h-10 bg-white border border-slate-200 rounded-xl px-4 flex items-center text-xs text-slate-400 italic">Search...</div>
         <div class="w-10 h-10 bg-slate-900 rounded-full border-4 border-white shadow-lg overflow-hidden"></div>
       </div>
     </header>

     <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
       <div class="p-6 bg-white border border-slate-200 rounded-3xl shadow-sm">
         <p class="text-xs font-bold text-slate-400 uppercase mb-2">Total Revenue</p>
         <h2 class="text-3xl font-black mb-2">$128,430</h2>
         <div class="text-xs font-bold text-emerald-500">+12.5% from last month</div>
       </div>
       <div class="p-6 bg-white border border-slate-200 rounded-3xl shadow-sm">
         <p class="text-xs font-bold text-slate-400 uppercase mb-2">Active Users</p>
         <h2 class="text-3xl font-black mb-2">12,543</h2>
         <div class="text-xs font-bold text-emerald-500">+8.2% from last month</div>
       </div>
       <div class="p-6 bg-white border border-slate-200 rounded-3xl shadow-sm">
         <p class="text-xs font-bold text-slate-400 uppercase mb-2">Conv. Rate</p>
         <h2 class="text-3xl font-black mb-2">2.4%</h2>
         <div class="text-xs font-bold text-rose-500">-0.4% from last month</div>
       </div>
     </div>

     <div class="bg-white border border-slate-200 rounded-3xl p-8 shadow-sm h-64 flex flex-col justify-between">
        <h3 class="font-bold">Growth Projection</h3>
        <div class="flex items-end gap-2 h-32">
           <div class="w-full bg-indigo-100 rounded-t-lg h-1/2"></div>
           <div class="w-full bg-indigo-200 rounded-t-lg h-3/4"></div>
           <div class="w-full bg-indigo-600 rounded-t-lg h-full"></div>
           <div class="w-full bg-indigo-300 rounded-t-lg h-2/3"></div>
           <div class="w-full bg-indigo-100 rounded-t-lg h-1/3"></div>
        </div>
     </div>
  </main>
</div>
`,
    css: ``,
    js: ``,
  },
  {
    id: 'saas-minimal',
    name: 'Flow SaaS',
    category: 'saas',
    keywords: ['saas', 'cloud', 'minimal', 'business', 'clean', 'simple'],
    description: 'Clean SaaS landing page.',
    html: `
<div class="min-h-screen bg-white text-zinc-900 font-sans">
  <nav class="max-w-7xl mx-auto flex items-center justify-between p-8">
    <div class="flex items-center gap-10">
      <div class="text-2xl font-bold tracking-tighter">flow.</div>
      <div class="hidden md:flex gap-8 text-sm font-medium text-zinc-500">
        <a href="#" class="hover:text-black transition">Solutions</a>
        <a href="#" class="hover:text-black transition">Pricing</a>
        <a href="#" class="hover:text-black transition">About</a>
      </div>
    </div>
    <div class="flex items-center gap-4">
      <button class="text-sm font-medium">Log in</button>
      <button class="bg-black text-white px-6 py-2.5 rounded-full text-sm font-medium hover:bg-zinc-800 transition">Get Started</button>
    </div>
  </nav>

  <main class="max-w-3xl mx-auto text-center py-32 px-8">
    <h1 class="text-[clamp(3rem,8vw,5rem)] font-extrabold tracking-tight leading-[0.95] mb-8">
      Streamline your <br/> <span class="italic text-zinc-400">workflow.</span>
    </h1>
    <p class="text-xl text-zinc-500 font-medium mb-12 max-w-xl mx-auto">
      The all-in-one platform for modern teams to manage projects, automate tasks, and scale faster.
    </p>
    <div class="flex flex-col sm:flex-row justify-center gap-4">
       <button class="bg-black text-white px-8 py-4 rounded-full font-bold hover:scale-105 transition shadow-2xl">Try Flow for free</button>
       <button class="px-8 py-4 rounded-full font-bold border border-zinc-200 hover:bg-zinc-50 transition">Book a demo</button>
    </div>
  </main>
</div>
`,
    css: ``,
    js: ``,
  },
  {
    id: 'bio-modern',
    name: 'Echo Bio',
    category: 'bio',
    keywords: ['bio', 'linktree', 'social', 'minimal', 'personal'],
    description: 'Modern vertical profile links.',
    html: `
<div class="min-h-screen bg-zinc-900 text-white font-sans flex flex-col items-center p-8 pt-24">
  <div class="w-24 h-24 rounded-full bg-gradient-to-tr from-rose-500 to-indigo-500 p-1 mb-6">
     <div class="w-full h-full rounded-full bg-zinc-900 border-4 border-zinc-900 shadow-xl overflow-hidden"></div>
  </div>
  <h1 class="text-2xl font-bold tracking-tight mb-2">@johndoe</h1>
  <p class="text-zinc-500 text-sm mb-12 text-center max-w-xs">Building the future of digital art and web3 experiences. Based in Tokyo.</p>

  <div class="w-full max-w-sm space-y-4">
     <a href="#" class="block w-full p-4 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 hover:border-white/20 transition-all text-center font-bold">Latest NFT Drop</a>
     <a href="#" class="block w-full p-4 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 hover:border-white/20 transition-all text-center font-bold">YouTube Channel</a>
     <a href="#" class="block w-full p-4 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 hover:border-white/20 transition-all text-center font-bold">Twitter Updates</a>
     <a href="#" class="block w-full p-4 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 hover:border-white/20 transition-all text-center font-bold">Personal Portfolio</a>
  </div>

  <div class="mt-auto pt-24 text-zinc-600 text-[10px] uppercase font-bold tracking-[0.4em]">ECHOBIO 2024</div>
</div>
`,
    css: ``,
    js: ``,
  },
  {
    id: 'blog-editorial',
    name: 'The Journal',
    category: 'blog',
    keywords: ['blog', 'writing', 'articles', 'journal', 'news', 'minimal'],
    description: 'A sophisticated reading experience.',
    html: `
<div class="min-h-screen bg-[#faf9f6] text-[#1a1a1a] font-serif">
  <nav class="border-b border-black/10 py-6 px-12 flex justify-between items-center bg-white sticky top-0 z-50">
    <div class="text-xs uppercase tracking-[0.3em] font-sans font-bold">Issue No. 04</div>
    <div class="text-3xl font-black italic tracking-tighter">The Journal.</div>
    <div class="text-xs uppercase tracking-[0.3em] font-sans font-bold">May 2024</div>
  </nav>

  <main class="max-w-4xl mx-auto py-24 px-8">
    <article>
       <div class="text-center mb-16">
          <div class="text-xs uppercase tracking-widest font-sans font-bold mb-4 text-orange-600">Culture & Design</div>
          <h1 class="text-5xl md:text-7xl font-bold leading-tight mb-8">The Architecture of Stillness in Digital Spaces</h1>
          <p class="text-xl italic text-zinc-500 mb-8">Exploring the intersection of minimalism and human psychology in the modern age.</p>
          <div class="flex items-center justify-center gap-4 text-xs uppercase tracking-widest font-sans font-black opacity-40">
             <span>By Elena Vance</span>
             <span class="w-1 h-1 rounded-full bg-black"></span>
             <span>12 Min Read</span>
          </div>
       </div>

       <div class="aspect-video bg-zinc-200 mb-16 rounded-xl overflow-hidden shadow-2xl">
          <div class="w-full h-full bg-gradient-to-br from-zinc-300 to-zinc-100"></div>
       </div>

       <div class="max-w-2xl mx-auto text-xl leading-relaxed space-y-8 first-letter:text-7xl first-letter:font-black first-letter:mr-3 first-letter:float-left">
          <p>The quest for minimalist UI design is often misunderstood as a purely aesthetic choice. In reality, it is a psychological necessity. As our digital lives become increasingly cluttered with notifications and micro-interactions, the need for spaces that offer a reprieve—digital sanctuaries—has never been greater.</p>
          <p>Stillness, in the context of interface design, is not about the absence of content. It is about the presence of balance. When every pixel is intentional, the user experience shifts from consumption to contemplation. This is where true engagement begins.</p>
       </div>
    </article>
  </main>
</div>
`,
    css: ``,
    js: ``,
  }
];
