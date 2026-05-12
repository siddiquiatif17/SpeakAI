import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import { HiOutlineChatBubbleLeftRight, HiOutlineMicrophone, HiOutlineChartBar, HiOutlineBolt, HiOutlineSparkles, HiOutlineAcademicCap, HiOutlineArrowRight, HiOutlineStar, HiOutlineCheckCircle } from 'react-icons/hi2';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import { scenarioConfig } from '../utils/scenarioConfig';

const useCounter = (target, duration = 2000) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const inc = target / (duration / 16);
    const t = setInterval(() => {
      start += inc;
      if (start >= target) { setCount(target); clearInterval(t); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(t);
  }, [inView, target, duration]);
  return { count, ref };
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.6, delay: i * 0.1 } }),
};
const stagger = { visible: { transition: { staggerChildren: 0.1 } } };

const features = [
  { icon: HiOutlineChatBubbleLeftRight, title: 'Real-time AI Conversations', desc: 'Chat with intelligent AI agents that adapt to your skill level' },
  { icon: HiOutlineMicrophone, title: 'Voice Mode', desc: 'Practice speaking naturally with built-in voice recognition' },
  { icon: HiOutlineBolt, title: 'Instant Feedback', desc: 'Get detailed scores and tips after every session' },
  { icon: HiOutlineChartBar, title: 'Progress Tracking', desc: 'Visualize your growth with charts and streaks' },
  { icon: HiOutlineSparkles, title: '8 Unique Scenarios', desc: 'Practice every type of communication situation' },
  { icon: HiOutlineAcademicCap, title: 'Detailed Analytics', desc: 'Track filler words, vocabulary, and confidence' },
];

const testimonials = [
  { name: 'Priya Sharma', role: 'Software Engineer', text: "As a fresher, SpeakAI helped me crack my first interview at a top tech company!", avatar: 'P' },
  { name: 'Alex Chen', role: 'Product Manager', text: "The salary negotiation practice paid off — I negotiated a 30% higher offer.", avatar: 'A' },
  { name: 'Sarah Johnson', role: 'MBA Student', text: "After 20 sessions, I delivered my best pitch ever. The progress tracking kept me motivated.", avatar: 'S' },
];

const LandingPage = () => {
  const s1 = useCounter(10000);
  const s2 = useCounter(50000);
  const s3 = useCounter(8);
  const s4 = useCounter(48);

  return (
    <div className="min-h-screen bg-gray-950">
      <Navbar />
      {/* HERO */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-950/50 via-gray-950 to-purple-950/50 animate-gradient-bg bg-300%" />
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-indigo-500/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '3s' }} />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div initial="hidden" animate="visible" variants={stagger}>
              <motion.div variants={fadeUp} custom={0} className="inline-flex items-center gap-2 bg-indigo-500/10 border border-indigo-500/20 rounded-full px-4 py-1.5 mb-6">
                <HiOutlineSparkles className="w-4 h-4 text-indigo-400" />
                <span className="text-sm text-indigo-300">AI-Powered Communication Coach</span>
              </motion.div>
              <motion.h1 variants={fadeUp} custom={1} className="text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-tight mb-6">
                <span className="text-white">Practice.</span>{' '}
                <span className="gradient-text-lg">Speak.</span>{' '}
                <span className="text-white">Succeed.</span>
              </motion.h1>
              <motion.p variants={fadeUp} custom={2} className="text-lg text-gray-400 mb-8 max-w-lg leading-relaxed">
                Master communication skills with AI-powered practice sessions. Ace interviews, negotiate better, speak confidently.
              </motion.p>
              <motion.div variants={fadeUp} custom={3} className="flex flex-wrap gap-4">
                <Link to="/register" className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white rounded-xl px-8 py-4 font-semibold transition-all duration-300 hover:scale-105 active:scale-95 shadow-lg shadow-indigo-500/25 flex items-center gap-2">
                  Start Practicing Free <HiOutlineArrowRight className="w-5 h-5" />
                </Link>
                <a href="#features" className="btn-secondary flex items-center gap-2">See How It Works</a>
              </motion.div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.3 }} className="hidden lg:block">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/20 to-purple-500/20 rounded-3xl blur-xl" />
                <div className="relative bg-gray-800/80 backdrop-blur-xl border border-gray-700/50 rounded-3xl p-6 shadow-2xl">
                  <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-700/50">
                    <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center text-sm font-bold">AI</div>
                    <div><p className="text-sm font-semibold text-white">Interview Coach</p><p className="text-xs text-green-400">● Active</p></div>
                  </div>
                  <div className="space-y-4">
                    <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.8 }} className="flex gap-3">
                      <div className="w-8 h-8 bg-indigo-500/20 rounded-full flex items-center justify-center text-xs text-indigo-400 shrink-0">AI</div>
                      <div className="bg-indigo-900/30 border border-indigo-500/20 rounded-2xl rounded-tl-sm px-4 py-3 max-w-[80%]">
                        <p className="text-sm text-gray-200">Tell me about a time you led a challenging project.</p>
                      </div>
                    </motion.div>
                    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.2 }} className="flex gap-3 justify-end">
                      <div className="bg-gray-700/50 border border-gray-600/50 rounded-2xl rounded-tr-sm px-4 py-3 max-w-[80%]">
                        <p className="text-sm text-gray-200">I led a team of 5 to migrate our monolith to microservices...</p>
                      </div>
                    </motion.div>
                    <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.6 }} className="flex gap-3">
                      <div className="w-8 h-8 bg-indigo-500/20 rounded-full flex items-center justify-center text-xs text-indigo-400 shrink-0">AI</div>
                      <div className="bg-indigo-900/30 border border-indigo-500/20 rounded-2xl rounded-tl-sm px-4 py-3 max-w-[80%]">
                        <p className="text-sm text-gray-200">Great! What challenges did you face? 🎯</p>
                      </div>
                    </motion.div>
                  </div>
                  <div className="mt-6 flex gap-2">
                    <div className="flex-1 bg-gray-900/50 border border-gray-700 rounded-xl px-4 py-3 text-sm text-gray-500">Type your response...</div>
                    <div className="w-11 h-11 bg-indigo-600 rounded-xl flex items-center justify-center"><HiOutlineMicrophone className="w-5 h-5" /></div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="py-16 border-y border-gray-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[{ r: s1, s: '+', l: 'Users' }, { r: s2, s: '+', l: 'Sessions' }, { r: s3, s: '', l: 'Scenarios' }, { r: s4, s: '★', l: 'Rating', d: true }].map((st, i) => (
            <div key={i} ref={st.r.ref} className="text-center">
              <p className="text-3xl sm:text-4xl font-extrabold gradient-text">{st.d ? (st.r.count / 10).toFixed(1) : st.r.count.toLocaleString()}{st.s}</p>
              <p className="text-sm text-gray-400 mt-1">{st.l}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="text-center mb-16">
            <motion.h2 variants={fadeUp} className="text-3xl sm:text-4xl font-bold text-white mb-4">Everything you need to <span className="gradient-text">speak with confidence</span></motion.h2>
            <motion.p variants={fadeUp} className="text-gray-400 max-w-2xl mx-auto">AI-powered practice with instant feedback to accelerate your growth.</motion.p>
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <motion.div key={i} variants={fadeUp} custom={i} className="glass-card-hover group cursor-default">
                <div className="w-12 h-12 bg-indigo-500/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-indigo-500/20 transition-colors"><f.icon className="w-6 h-6 text-indigo-400" /></div>
                <h3 className="text-lg font-semibold text-white mb-2">{f.title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* SCENARIOS */}
      <section className="py-24 bg-gray-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="text-center mb-16">
            <motion.h2 variants={fadeUp} className="text-3xl sm:text-4xl font-bold text-white mb-4">8 Scenarios to <span className="gradient-text">master any situation</span></motion.h2>
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {scenarioConfig.map((s, i) => (
              <motion.div key={s.id} variants={fadeUp} custom={i} className="glass-card-hover group cursor-pointer">
                <div className="text-4xl mb-3">{s.emoji}</div>
                <h3 className="text-base font-semibold text-white mb-1">{s.name}</h3>
                <p className="text-xs text-gray-400 mb-3">{s.description}</p>
                <span className="text-xs text-indigo-400 font-medium flex items-center gap-1">Try This <HiOutlineArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" /></span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="text-3xl sm:text-4xl font-bold text-white mb-16 text-center">How it <span className="gradient-text">works</span></motion.h2>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="grid md:grid-cols-3 gap-8 relative">
            <div className="hidden md:block absolute top-16 left-[16%] right-[16%] h-[2px] bg-gradient-to-r from-indigo-500/50 via-purple-500/50 to-indigo-500/50" />
            {[{ s: '01', t: 'Choose Scenario', d: 'Pick from 8 real-world scenarios', i: '🎯' }, { s: '02', t: 'Talk to AI Agent', d: 'Natural conversation with voice or text', i: '💬' }, { s: '03', t: 'Get Feedback', d: 'Detailed scores and track improvement', i: '📊' }].map((step, i) => (
              <motion.div key={i} variants={fadeUp} custom={i} className="text-center relative">
                <div className="w-14 h-14 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center text-2xl mx-auto mb-4 shadow-lg shadow-indigo-500/20 relative z-10">{step.i}</div>
                <p className="text-xs text-indigo-400 font-bold mb-2">STEP {step.s}</p>
                <h3 className="text-lg font-semibold text-white mb-2">{step.t}</h3>
                <p className="text-sm text-gray-400">{step.d}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24 bg-gray-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="text-3xl sm:text-4xl font-bold text-white mb-16 text-center">Loved by <span className="gradient-text">thousands</span></motion.h2>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div key={i} variants={fadeUp} custom={i} className="glass-card">
                <div className="flex gap-1 mb-4">{[...Array(5)].map((_, j) => <HiOutlineStar key={j} className="w-4 h-4 text-yellow-400 fill-yellow-400" />)}</div>
                <p className="text-sm text-gray-300 mb-6 leading-relaxed italic">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center font-semibold text-sm">{t.avatar}</div>
                  <div><p className="text-sm font-semibold text-white">{t.name}</p><p className="text-xs text-gray-400">{t.role}</p></div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="text-center mb-16">
            <motion.h2 variants={fadeUp} className="text-3xl sm:text-4xl font-bold text-white mb-4">Simple <span className="gradient-text">Pricing</span></motion.h2>
            <motion.p variants={fadeUp} className="text-gray-400">Start for free and upgrade as you grow.</motion.p>
          </motion.div>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Free */}
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="glass-card flex flex-col">
              <div className="mb-8">
                <h3 className="text-xl font-bold text-white mb-2">Free</h3>
                <p className="text-sm text-gray-400">Perfect for getting started</p>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="text-4xl font-bold text-white">$0</span>
                  <span className="text-gray-500 text-sm">/month</span>
                </div>
              </div>
              <ul className="space-y-4 mb-8 flex-1">
                {['3 sessions per day', 'All 8 scenarios', 'Basic feedback', 'Progress charts', 'Community access'].map((f, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm text-gray-300">
                    <HiOutlineCheckCircle className="w-5 h-5 text-indigo-400" /> {f}
                  </li>
                ))}
              </ul>
              <Link to="/register" className="btn-secondary w-full text-center">Get Started</Link>
            </motion.div>
            {/* Pro */}
            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl blur-lg opacity-20" />
              <div className="relative glass-card border-indigo-500/50 flex flex-col h-full ring-2 ring-indigo-500/20">
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-indigo-500 to-purple-600 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">Most Popular</div>
                <div className="mb-8">
                  <h3 className="text-xl font-bold text-white mb-2">Pro</h3>
                  <p className="text-sm text-gray-400">For serious communicators</p>
                  <div className="mt-4 flex items-baseline gap-1">
                    <span className="text-4xl font-bold text-white">$19</span>
                    <span className="text-gray-500 text-sm">/month</span>
                  </div>
                </div>
                <ul className="space-y-4 mb-8 flex-1">
                  {['Unlimited sessions', 'Advanced AI feedback', 'Voice mode analytics', 'Personalized learning path', 'Priority support', 'Filler word cloud'].map((f, i) => (
                    <li key={i} className="flex items-center gap-3 text-sm text-gray-300">
                      <HiOutlineCheckCircle className="w-5 h-5 text-indigo-400" /> {f}
                    </li>
                  ))}
                </ul>
                <Link to="/register" className="btn-primary w-full text-center">Go Pro</Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl">
            <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-purple-600" />
            <div className="relative text-center py-16 px-8">
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Start Your Journey Today</h2>
              <p className="text-indigo-100 mb-8 max-w-md mx-auto">Join thousands leveling up their communication skills with AI.</p>
              <Link to="/register" className="inline-flex items-center gap-2 bg-white text-indigo-700 rounded-xl px-8 py-4 font-bold transition-all duration-300 hover:scale-105 active:scale-95 shadow-xl">
                Get Started Free <HiOutlineArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default LandingPage;
