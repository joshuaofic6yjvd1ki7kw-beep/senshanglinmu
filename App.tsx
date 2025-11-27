import React, { useState, useEffect } from 'react';
import { 
  Palette, 
  Cpu, 
  Rocket, 
  TrendingUp, 
  Users, 
  Award, 
  CheckCircle2, 
  PlayCircle, 
  BookOpen, 
  School,
  ArrowRight,
  Sparkles,
  BarChart3,
  Lightbulb,
  Target,
  Zap,
  Quote,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import FlowingBackground from './components/FlowingBackground';
import { FadeIn } from './components/IntersectionObserver';
import { CurriculumStage } from './types';

// Data
const curriculumData: CurriculumStage[] = [
  {
    id: 1,
    age: "5-8岁",
    title: "L1 基础阶",
    desc: "思维构建与艺术启蒙 (Foundation & Mindset)",
    output: "构建“骨架”：提供可调用的素材与逻辑，解决“能不能做”的问题。"
  },
  {
    id: 2,
    age: "9-12岁",
    title: "L2 进阶阶",
    desc: "价值落地与内容产出 (Value & Production)",
    output: "注入“灵魂”：将素材组装成有社会价值的产品，解决“有没有用”的问题。"
  },
  {
    id: 3,
    age: "13-18岁",
    title: "L3 高阶阶",
    desc: "AI赋能与未来出口 (Future & AI)",
    output: "插上“翅膀”：用AI技术极速放大产能与质量，解决“强不强”的问题（对接未来）。"
  }
];

const testimonials = [
  {
    id: 1,
    name: "张校长",
    role: "某市实验小学副校长",
    content: "引入数字媒体艺术课程后，我们在区级艺术展演中脱颖而出，孩子们的创意通过技术手段得到了极大的释放，家长反响非常热烈。"
  },
  {
    id: 2,
    name: "李女士",
    role: "学员家长 (孩子10岁)",
    content: "以前孩子画画坐不住，现在用iPad做定格动画能专注一整天。看到他能把自己的画动起来，这种成就感是传统画画课给不了的。"
  },
  {
    id: 3,
    name: "王老师",
    role: "资深美术教研员",
    content: "这套课程体系非常完善，从素材库到AI辅助工具，不仅解决了我们美术老师不懂技术的痛点，还让教学效率提升了数倍。"
  },
  {
    id: 4,
    name: "赵先生",
    role: "知名少儿美术机构创始人",
    content: "合作第一期周末班就爆满，续费率达到了90%以上。这就是我们一直在寻找的差异化竞争产品，真正实现了品牌升级。"
  }
];

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState(1);
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const nextTestimonial = () => {
    setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setActiveTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <div className="relative min-h-screen text-slate-100 font-sans selection:bg-pink-500 selection:text-white">
      <FlowingBackground />

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 glass-card border-b border-white/10 px-6 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          {/* Abstract Logo Graphic - No Text */}
          <div className="flex items-center gap-1.5 cursor-pointer group" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="w-1.5 h-6 bg-gradient-to-b from-pink-400 to-purple-600 rounded-full group-hover:h-8 transition-all duration-300 shadow-[0_0_10px_rgba(236,72,153,0.5)]"></div>
            <div className="w-1.5 h-4 bg-gradient-to-b from-purple-400 to-indigo-600 rounded-full group-hover:h-6 transition-all duration-300 delay-75 shadow-[0_0_10px_rgba(139,92,246,0.5)]"></div>
            <div className="w-1.5 h-8 bg-gradient-to-b from-indigo-400 to-blue-600 rounded-full group-hover:h-5 transition-all duration-300 delay-150 shadow-[0_0_10px_rgba(99,102,241,0.5)]"></div>
          </div>
          
          <div className="hidden md:flex gap-8 text-sm font-medium text-slate-300">
            <button onClick={() => scrollToSection('market')} className="hover:text-pink-300 transition-colors">市场机会</button>
            <button onClick={() => scrollToSection('solution')} className="hover:text-pink-300 transition-colors">解决方案</button>
            <button onClick={() => scrollToSection('model')} className="hover:text-pink-300 transition-colors">合作模式</button>
            <button onClick={() => scrollToSection('execution')} className="hover:text-pink-300 transition-colors">落地计划</button>
          </div>
          
          {/* Right side abstract decorative element */}
          <div className="flex items-center gap-2 opacity-40">
             <div className="w-1 h-1 rounded-full bg-white"></div>
             <div className="w-1 h-1 rounded-full bg-white"></div>
             <div className="w-1 h-1 rounded-full bg-white"></div>
          </div>
        </div>
      </nav>

      <main className="pt-20">
        {/* Hero Section */}
        <section className="min-h-[90vh] flex flex-col justify-center items-center text-center px-4 relative overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[100px] -z-10 animate-pulse-slow"></div>
          
          <FadeIn delay={100} className="mb-4">
            <span className="inline-block py-1 px-3 rounded-full bg-white/10 border border-white/20 text-pink-300 text-sm font-medium tracking-wide mb-6">
              2025 美育政策红利抢占计划
            </span>
          </FadeIn>
          
          <FadeIn delay={200}>
            <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-pink-200 to-indigo-200">
              引领 "美术 + 科技"<br />
              双引擎变革
            </h1>
          </FadeIn>
          
          <FadeIn delay={400}>
            <p className="text-lg md:text-2xl text-slate-300 max-w-4xl mx-auto mb-10 font-light leading-relaxed">
              青少年数字媒体艺术课程引进与校区升级方案<br/>
              <span className="text-base text-pink-200/80 mt-2 block font-medium">抢占2025美育政策红利，实现品牌与营收的双重突破</span>
            </p>
          </FadeIn>

          <FadeIn delay={600} className="flex flex-col sm:flex-row gap-4">
            <button onClick={() => scrollToSection('solution')} className="group bg-gradient-to-r from-pink-500 to-violet-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:shadow-lg hover:shadow-pink-500/25 transition-all flex items-center gap-2">
              探索课程体系
              <ArrowRight className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button onClick={() => scrollToSection('market')} className="glass-card px-8 py-4 rounded-full font-bold text-lg hover:bg-white/10 transition-all">
              了解市场机会
            </button>
          </FadeIn>
        </section>

        {/* Problem & Opportunity Section */}
        <section id="market" className="py-24 px-4 max-w-7xl mx-auto">
          <FadeIn>
            <h2 className="text-3xl md:text-5xl font-bold mb-16 text-center">传统美术教育的难题与新机会</h2>
          </FadeIn>

          <div className="grid md:grid-cols-2 gap-12">
            <FadeIn direction="left" className="glass-card p-8 rounded-3xl border border-red-500/20 relative overflow-hidden group hover:-translate-y-2 hover:shadow-2xl hover:shadow-red-900/20 transition-all duration-300">
              <div className="absolute -right-10 -top-10 w-40 h-40 bg-red-500/10 rounded-full blur-3xl group-hover:bg-red-500/20 transition-all"></div>
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-red-500/20 rounded-xl text-red-400">
                  <TrendingUp size={32} className="rotate-180" />
                </div>
                <h3 className="text-2xl font-bold text-red-200">市场：竞争太激烈</h3>
              </div>
              <ul className="space-y-4 text-slate-300">
                <li className="flex gap-3">
                  <span className="text-red-400 font-bold">•</span>
                  <span><strong className="text-white">内卷死局：</strong>传统美术存量博弈，恶性低价竞争</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-red-400 font-bold">•</span>
                  <span><strong className="text-white">认知升级：</strong>新竞争格局“未来竞争力”价值体现</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-red-400 font-bold">•</span>
                  <span><strong className="text-white">供需断层：</strong>低水平内卷，教学内容严重滞后</span>
                </li>
              </ul>
            </FadeIn>

            <FadeIn direction="right" className="glass-card p-8 rounded-3xl border border-green-500/20 relative overflow-hidden group hover:-translate-y-2 hover:shadow-2xl hover:shadow-green-900/20 transition-all duration-300">
              <div className="absolute -right-10 -top-10 w-40 h-40 bg-green-500/10 rounded-full blur-3xl group-hover:bg-green-500/20 transition-all"></div>
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-green-500/20 rounded-xl text-green-400">
                  <TrendingUp size={32} />
                </div>
                <h3 className="text-2xl font-bold text-green-200">政策：好机会来了</h3>
              </div>
              <ul className="space-y-4 text-slate-300">
                <li className="flex gap-3">
                  <span className="text-green-400 font-bold">•</span>
                  <span><strong className="text-white">背景：</strong>教育部2025年“全国示范性特色学校”计划启动</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-green-400 font-bold">•</span>
                  <span><strong className="text-white">风向：</strong>重点扶持数字媒体艺术类艺术团（区别于传统美术）</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-green-400 font-bold">•</span>
                  <span><strong className="text-white">硬指标：</strong>必须包含数字技术教学内容</span>
                </li>
              </ul>
            </FadeIn>
          </div>
        </section>

        {/* Core Drivers */}
        <section className="py-24 px-4 bg-black/20">
          <div className="max-w-7xl mx-auto">
            <FadeIn className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold">三大核心驱动力</h2>
            </FadeIn>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  icon: <Award size={40} />,
                  title: "权威背书，硬性指标",
                  desc: "“国家级示范校创建工程”将数字媒体艺术列为必考项，不再是可有可无的锦上添花，而是学校评优的准入门槛。",
                  color: "text-yellow-400",
                  bg: "bg-yellow-400/10"
                },
                {
                  icon: <Cpu size={40} />,
                  title: "抢占未来赛道",
                  desc: "高知群体渴望孩子掌握AI+艺术的未来技能。数字艺术作品集可服务升学综评及海外留学，具备高含金量。",
                  color: "text-blue-400",
                  bg: "bg-blue-400/10"
                },
                {
                  icon: <Palette size={40} />,
                  title: "差异化竞争",
                  desc: "突破传统美术同质化困局，打造“美术+科技”双引擎，提升校区品牌力与市场竞争力。",
                  color: "text-pink-400",
                  bg: "bg-pink-400/10"
                }
              ].map((item, idx) => (
                <FadeIn key={idx} delay={idx * 200} className="glass-card p-8 rounded-2xl hover:-translate-y-2 hover:shadow-2xl hover:shadow-purple-900/20 transition-all duration-300">
                  <div className={`w-16 h-16 ${item.bg} ${item.color} rounded-2xl flex items-center justify-center mb-6`}>
                    {item.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-4">{item.title}</h3>
                  <p className="text-slate-400 leading-relaxed text-sm md:text-base">{item.desc}</p>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* Solutions / Curriculum */}
        <section id="solution" className="py-24 px-4 max-w-7xl mx-auto">
          <FadeIn className="text-center mb-8">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">我们的解决方案</h2>
            <p className="text-xl text-pink-400 font-medium">数字媒体艺术实训室：高端产品线增量方案</p>
            <p className="text-slate-400 max-w-3xl mx-auto mt-6 leading-relaxed">
              我们不改变贵校区现有的核心业务，而是为您增加一条符合政策导向、满足市场需求的高端产品线。
              该课程体系严格遵循“非学科”红线，对标教育部“白名单”赛事，确保合规性与权威性。
            </p>
          </FadeIn>

          <div className="mt-12">
            <div className="flex justify-center gap-4 mb-12 flex-wrap">
              {curriculumData.map((stage) => (
                <button
                  key={stage.id}
                  onClick={() => setActiveTab(stage.id)}
                  className={`px-8 py-3 rounded-full font-bold transition-all ${
                    activeTab === stage.id
                      ? 'bg-white text-indigo-900 shadow-lg shadow-white/20 scale-105'
                      : 'glass-card text-slate-400 hover:bg-white/10'
                  }`}
                >
                  {stage.title}
                </button>
              ))}
            </div>

            <div className="relative min-h-[400px]">
              {curriculumData.map((stage) => (
                <div
                  key={stage.id}
                  className={`transition-all duration-500 absolute w-full ${
                    activeTab === stage.id ? 'opacity-100 translate-x-0 z-10' : 'opacity-0 translate-x-20 z-0 pointer-events-none'
                  }`}
                >
                  <div className="glass-card rounded-3xl p-8 md:p-12 border border-white/10 bg-gradient-to-br from-white/5 to-transparent hover:shadow-2xl hover:shadow-indigo-500/10 transition-shadow">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                      <div>
                        <div className="text-pink-400 font-bold text-lg mb-2">{stage.age}</div>
                        <h3 className="text-3xl md:text-3xl font-bold mb-6">{stage.desc}</h3>
                        <p className="text-slate-300 text-lg mb-8 leading-relaxed border-l-4 border-indigo-500 pl-4 bg-indigo-500/10 py-2">
                          {stage.output}
                        </p>
                      </div>
                      <div className="h-full min-h-[300px] rounded-2xl bg-black/30 border border-white/10 flex items-center justify-center relative overflow-hidden group">
                         {/* Visual Area - Clean, abstract graphics, strictly preserving text/icons as requested */}
                         <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/20 to-pink-500/20 opacity-50 group-hover:opacity-70 transition-opacity"></div>
                         {stage.id === 1 && <div className="text-center animate-float"><PlayCircle size={64} className="mx-auto mb-4 text-pink-400" /><p>L1 骨架：素材与逻辑</p></div>}
                         {stage.id === 2 && <div className="text-center animate-float"><CheckCircle2 size={64} className="mx-auto mb-4 text-blue-400" /><p>L2 灵魂：社会价值产品</p></div>}
                         {stage.id === 3 && <div className="text-center animate-float"><Cpu size={64} className="mx-auto mb-4 text-purple-400" /><p>L3 翅膀：AI放大产能</p></div>}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Cooperation Model */}
        <section id="model" className="py-24 px-4 bg-gradient-to-b from-transparent to-black/40">
          <div className="max-w-7xl mx-auto">
            <FadeIn className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold mb-6">轻资产 "店中店" 合作模式</h2>
              <p className="text-xl text-slate-400">资源置换 + 营收分成，降低双方风险</p>
            </FadeIn>

            <div className="grid md:grid-cols-2 gap-8 relative">
              {/* Connector */}
              <div className="hidden md:block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-indigo-900 font-bold shadow-xl shadow-pink-500/20">
                  +
                </div>
              </div>

              <FadeIn direction="left" className="glass-card p-10 rounded-3xl border-t-4 border-t-slate-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-slate-700/20 transition-all duration-300">
                <div className="flex items-center gap-4 mb-8">
                  <div className="p-4 bg-slate-700/30 rounded-2xl">
                    <School size={32} className="text-slate-300" />
                  </div>
                  <h3 className="text-2xl font-bold">贵校区提供</h3>
                </div>
                <ul className="space-y-6">
                  <li className="flex gap-4">
                    <div className="w-6 h-6 rounded-full bg-slate-700/50 flex items-center justify-center text-xs shrink-0">1</div>
                    <div>
                      <h4 className="font-bold text-slate-200">场地支持</h4>
                      <p className="text-slate-400 text-sm mt-1">利用周末闲置时段或利用率不高的教室，只需标准教室即可。</p>
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <div className="w-6 h-6 rounded-full bg-slate-700/50 flex items-center justify-center text-xs shrink-0">2</div>
                    <div>
                      <h4 className="font-bold text-slate-200">生源支持</h4>
                      <p className="text-slate-400 text-sm mt-1">向现有在读学员（尤其是大龄段有流失风险的学员）推广新课程。</p>
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <div className="w-6 h-6 rounded-full bg-slate-700/50 flex items-center justify-center text-xs shrink-0">3</div>
                    <div>
                      <h4 className="font-bold text-slate-200">基础运营</h4>
                      <p className="text-slate-400 text-sm mt-1">协助前台咨询与收费，利用现有运营体系。</p>
                    </div>
                  </li>
                </ul>
              </FadeIn>

              <FadeIn direction="right" className="glass-card p-10 rounded-3xl border-t-4 border-t-pink-500 bg-pink-500/5 hover:-translate-y-2 hover:shadow-2xl hover:shadow-pink-500/20 transition-all duration-300">
                <div className="flex items-center gap-4 mb-8">
                  <div className="p-4 bg-pink-500/20 rounded-2xl">
                    <Rocket size={32} className="text-pink-400" />
                  </div>
                  <h3 className="text-2xl font-bold">我方提供</h3>
                </div>
                <ul className="space-y-6">
                  <li className="flex gap-4">
                    <div className="w-6 h-6 rounded-full bg-pink-500/30 flex items-center justify-center text-xs shrink-0">1</div>
                    <div>
                      <h4 className="font-bold text-white">全套教研</h4>
                      <p className="text-slate-300 text-sm mt-1">完整的课程SOP、教学课件、AIGC技术支持与持续更新。</p>
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <div className="w-6 h-6 rounded-full bg-pink-500/30 flex items-center justify-center text-xs shrink-0">2</div>
                    <div>
                      <h4 className="font-bold text-white">专业师资</h4>
                      <p className="text-slate-300 text-sm mt-1">派出动画制作、剪辑、AIGC专业教师授课。</p>
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <div className="w-6 h-6 rounded-full bg-pink-500/30 flex items-center justify-center text-xs shrink-0">3</div>
                    <div>
                      <h4 className="font-bold text-white">设备方案 (BYOD)</h4>
                      <p className="text-slate-300 text-sm mt-1">学生自带iPad模式，无需投入资金采购昂贵电脑硬件。</p>
                    </div>
                  </li>
                </ul>
              </FadeIn>
            </div>
            
            <FadeIn delay={300} className="mt-12 text-center">
              <div className="inline-block px-8 py-4 rounded-2xl bg-gradient-to-r from-blue-900/40 to-purple-900/40 border border-blue-500/30">
                <span className="text-blue-300 font-bold">✨ 特别亮点 - 零硬件投入：</span>
                <span className="text-slate-200 ml-2">采用学生自带设备模式，大幅降低启动成本，快速试点验证。</span>
              </div>
            </FadeIn>
          </div>
        </section>

        {/* Revenue Stats */}
        <section className="py-24 px-4 max-w-7xl mx-auto">
          <FadeIn className="mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">收益预测与核心权益</h2>
          </FadeIn>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <FadeIn delay={0} className="text-center group">
              <div className="relative w-48 h-48 mx-auto mb-8 flex items-center justify-center">
                 <svg className="w-full h-full rotate-[-90deg]" viewBox="0 0 100 100">
                   <circle cx="50" cy="50" r="45" fill="none" stroke="#1e293b" strokeWidth="8" />
                   <circle cx="50" cy="50" r="45" fill="none" stroke="#f472b6" strokeWidth="8" strokeDasharray="283" strokeDashoffset="200" className="transition-all duration-1000 ease-out group-hover:stroke-pink-400" />
                 </svg>
                 <div className="absolute inset-0 flex items-center justify-center flex-col">
                   <span className="text-3xl font-bold text-white">30-50%</span>
                 </div>
              </div>
              <h3 className="text-xl font-bold text-pink-300 mb-2">课时费提升幅度</h3>
              <p className="text-slate-400 text-sm px-4">数字艺术定价300-500元/课时，比传统美术课程高30%-50%。</p>
            </FadeIn>

            <FadeIn delay={200} className="text-center group">
              <div className="relative w-48 h-48 mx-auto mb-8 flex items-center justify-center">
                 <svg className="w-full h-full rotate-[-90deg]" viewBox="0 0 100 100">
                   <circle cx="50" cy="50" r="45" fill="none" stroke="#1e293b" strokeWidth="8" />
                   <circle cx="50" cy="50" r="45" fill="none" stroke="#3b82f6" strokeWidth="8" strokeDasharray="283" strokeDashoffset="42" className="transition-all duration-1000 ease-out group-hover:stroke-blue-400" />
                 </svg>
                 <div className="absolute inset-0 flex items-center justify-center flex-col">
                   <span className="text-3xl font-bold text-white">85%+</span>
                 </div>
              </div>
              <h3 className="text-xl font-bold text-blue-300 mb-2">预期续费率</h3>
              <p className="text-slate-400 text-sm px-4">数字艺术具有连续性（项目制），续费率通常高于单次绘画课。</p>
            </FadeIn>

            <FadeIn delay={400} className="text-center group">
              <div className="relative w-48 h-48 mx-auto mb-8 flex items-center justify-center">
                 <svg className="w-full h-full rotate-[-90deg]" viewBox="0 0 100 100">
                   <circle cx="50" cy="50" r="45" fill="none" stroke="#1e293b" strokeWidth="8" />
                   <circle cx="50" cy="50" r="45" fill="none" stroke="#8b5cf6" strokeWidth="8" strokeDasharray="283" strokeDashoffset="0" className="transition-all duration-1000 ease-out group-hover:stroke-purple-400" />
                 </svg>
                 <div className="absolute inset-0 flex items-center justify-center flex-col">
                   <span className="text-3xl font-bold text-white">2X</span>
                 </div>
              </div>
              <h3 className="text-xl font-bold text-purple-300 mb-2">客单价增长倍数</h3>
              <p className="text-slate-400 text-sm px-4">科技属性溢价能力强 + 作品集服务，年客单价翻倍。</p>
            </FadeIn>
          </div>

          {/* Three Core Revenue Points */}
          <FadeIn>
            <h3 className="text-2xl font-bold mb-8 text-center border-t border-white/10 pt-8">三大核心收益点</h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="glass-card p-6 rounded-xl hover:bg-white/5 transition-colors hover:-translate-y-1 hover:shadow-lg hover:shadow-pink-900/10">
                <div className="flex items-center gap-3 mb-3 text-pink-300">
                  <TrendingUp size={24} />
                  <h4 className="font-bold text-lg">提高客单价</h4>
                </div>
                <p className="text-slate-400 text-sm leading-relaxed">
                  科技属性课程天然具备溢价能力，覆盖成本同时显著提升校区盈利水平。
                </p>
              </div>
              <div className="glass-card p-6 rounded-xl hover:bg-white/5 transition-colors hover:-translate-y-1 hover:shadow-lg hover:shadow-blue-900/10">
                <div className="flex items-center gap-3 mb-3 text-blue-300">
                  <Target size={24} />
                  <h4 className="font-bold text-lg">增强用户粘性</h4>
                </div>
                <p className="text-slate-400 text-sm leading-relaxed">
                  通过数字成长档案，延长学习周期，提升续费率，解决传统美术续费难题。
                </p>
              </div>
              <div className="glass-card p-6 rounded-xl hover:bg-white/5 transition-colors hover:-translate-y-1 hover:shadow-lg hover:shadow-purple-900/10">
                <div className="flex items-center gap-3 mb-3 text-purple-300">
                  <School size={24} />
                  <h4 className="font-bold text-lg">拓展B端业务</h4>
                </div>
                <p className="text-slate-400 text-sm leading-relaxed">
                  对接公立学校提供入校服务，B端反哺C端，优质生源引流回校区转化。
                </p>
              </div>
            </div>
          </FadeIn>
        </section>

        {/* B-End Business */}
        <section className="py-24 px-4 bg-indigo-950/30">
           <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-12 items-center">
             <FadeIn className="md:w-1/2">
                <h2 className="text-3xl md:text-5xl font-bold mb-6">B端进校业务<br/><span className="text-pink-400">双赢生态闭环</span></h2>
                <p className="text-slate-300 mb-8 leading-relaxed">
                  我们拥有成熟的“示范性学校孵化包”方案，协助贵校区对接周边公立学校，提供"课程+师资"一站式入校服务，帮助学校完成2025年考核指标。
                </p>
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center shrink-0 font-bold text-pink-400">1</div>
                    <div>
                      <h4 className="font-bold text-lg">对接公立学校</h4>
                      <p className="text-slate-400 text-sm">提供影视类艺术团课程与师资，满足示范校创建需求。</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center shrink-0 font-bold text-pink-400">2</div>
                    <div>
                      <h4 className="font-bold text-lg">开设社团课程</h4>
                      <p className="text-slate-400 text-sm">通过校内社团课建立信任，展示教学实力与成果。</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center shrink-0 font-bold text-pink-400">3</div>
                    <div>
                      <h4 className="font-bold text-lg">家长认可转化</h4>
                      <p className="text-slate-400 text-sm">优质生源自然引流回校区，转化为周末高端班学员。</p>
                    </div>
                  </div>
                   <div className="flex gap-4">
                    <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center shrink-0 font-bold text-pink-400">4</div>
                    <div>
                      <h4 className="font-bold text-lg">规模化复制</h4>
                      <p className="text-slate-400 text-sm">成功模式快速复制至更多学校，形成区域品牌影响力。</p>
                    </div>
                  </div>
                </div>
             </FadeIn>
             <FadeIn direction="right" className="md:w-1/2">
               <div className="glass-card p-8 rounded-3xl border border-white/10 bg-gradient-to-tr from-white/5 to-pink-500/10 hover:-translate-y-2 hover:shadow-2xl hover:shadow-pink-500/20 transition-all duration-300">
                  <div className="bg-black/40 rounded-xl p-6 text-center border border-pink-500/30">
                    <div className="flex justify-center mb-4 text-pink-400"><Zap size={32} /></div>
                    <p className="text-pink-200 mb-2 uppercase tracking-widest text-xs font-bold">核心逻辑</p>
                    <p className="text-2xl font-bold mb-1">B端反哺C端</p>
                    <div className="my-4 h-px bg-white/10 w-full"></div>
                    <p className="text-sm text-slate-300 leading-relaxed text-left">
                      进校服务不仅能产生直接营收，更重要的是通过在公立学校建立品牌信任，将优质生源引流回校区，实现C端高价值学员的精准获客，大幅降低市场推广成本。
                    </p>
                  </div>
               </div>
             </FadeIn>
           </div>
        </section>

        {/* Testimonials */}
        <section className="py-24 px-4 max-w-7xl mx-auto">
          <FadeIn className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">合作校区与家长反馈</h2>
            <p className="text-xl text-slate-400">来自一线教育工作者与家长的真实声音</p>
          </FadeIn>
          
          <div className="max-w-4xl mx-auto relative">
            {/* Nav Buttons */}
            <button 
              onClick={prevTestimonial}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-12 p-2 rounded-full bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition-all hidden md:block z-10"
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={32} />
            </button>
            
            <button 
              onClick={nextTestimonial}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-12 p-2 rounded-full bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition-all hidden md:block z-10"
              aria-label="Next testimonial"
            >
              <ChevronRight size={32} />
            </button>
            
            <div className="glass-card p-10 md:p-14 rounded-3xl relative overflow-hidden min-h-[300px] flex items-center">
              <div className="absolute top-8 left-8 text-pink-500/20">
                <Quote size={60} />
              </div>
              
              <div className="relative z-10 w-full">
                {testimonials.map((item, index) => (
                  <div 
                    key={item.id}
                    className={`transition-all duration-700 absolute w-full top-1/2 -translate-y-1/2 ${
                      index === activeTestimonial 
                        ? 'opacity-100 translate-x-0 animate-fade-in' 
                        : 'opacity-0 translate-x-10 pointer-events-none'
                    }`}
                    style={{ display: index === activeTestimonial ? 'block' : 'none', position: 'relative' }}
                  >
                    <p className="text-xl md:text-2xl text-slate-200 font-light italic leading-relaxed text-center mb-8">
                      "{item.content}"
                    </p>
                    <div className="text-center">
                      <h4 className="text-lg font-bold text-white">{item.name}</h4>
                      <p className="text-pink-400 text-sm font-medium">{item.role}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="flex justify-center gap-2 mt-8">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveTestimonial(idx)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    activeTestimonial === idx ? 'bg-pink-500 w-8' : 'bg-white/20 hover:bg-white/40'
                  }`}
                  aria-label={`Go to testimonial ${idx + 1}`}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Execution Plan */}
        <section id="execution" className="py-24 px-4 max-w-5xl mx-auto">
          <FadeIn className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">三步落地执行计划</h2>
            <p className="text-xl text-slate-400">先验证，后签约 —— 将决策风险降至为零</p>
          </FadeIn>

          <div className="relative">
             <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-pink-500 to-indigo-900 md:-translate-x-1/2"></div>
             
             {[
               {
                 week: "第1周",
                 step: "第一步：选拔体验",
                 detail: "从贵校区现有学员中，定向邀请10-15名有绘画基础的学员（建议8岁以上）参与体验筛选，确保首批学员质量。",
                 icon: <Users size={20} />
               },
               {
                 week: "第2周",
                 step: "第二步：爆款体验课",
                 detail: "举办《让你的画动起来》AIGC体验活动。现场AR展示，以展代销，自然转化，让家长直观感受价值。",
                 icon: <Sparkles size={20} />
               },
               {
                 week: "第3周",
                 step: "第三步：正式开班",
                 detail: "根据体验课转化情况，开设首期周末班。同步启动教师培训与监控，确保教学效果达标，奠定口碑。",
                 icon: <BarChart3 size={20} />
               }
             ].map((item, idx) => (
               <FadeIn key={idx} direction={idx % 2 === 0 ? "left" : "right"} className={`relative flex items-center gap-8 mb-12 ${idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                  <div className="hidden md:block w-1/2"></div>
                  <div className="absolute left-8 md:left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-pink-500 border-4 border-indigo-900 z-10 flex items-center justify-center text-white">
                    {item.icon}
                  </div>
                  <div className="w-full md:w-1/2 pl-20 md:pl-0 md:px-12">
                    <div className="glass-card p-6 rounded-2xl hover:bg-white/10 transition-colors hover:-translate-y-1 hover:shadow-xl hover:shadow-indigo-900/30">
                      <div className="text-pink-400 font-bold mb-1">{item.week}</div>
                      <h3 className="text-xl font-bold text-white mb-2">{item.step}</h3>
                      <p className="text-slate-400 text-sm leading-relaxed">{item.detail}</p>
                    </div>
                  </div>
               </FadeIn>
             ))}
          </div>
        </section>

        {/* Footer */}
        <footer id="contact" className="py-20 px-4 border-t border-white/10 bg-black/40 text-center">
          <FadeIn>
            <h2 className="text-3xl md:text-5xl font-bold mb-8">携手共创数字艺术教育新生态</h2>
            <div className="text-lg text-slate-300 max-w-3xl mx-auto mb-12 space-y-6">
              <p>我们深知教育行业的谨慎性与风险敏感度。因此，我们设计了这套轻资产、可验证、低风险的合作方案，让您在不影响现有业务的前提下，快速试点新课程，验证市场需求。</p>
              <p className="text-2xl font-bold text-white">用最低的成本完成最核心的数字化升级。</p>
              <p>2025年是美育政策的关键窗口期，也是数字艺术教育的爆发元年。我们期待与贵校区携手，抢占政策红利，打造区域内首个“美术+科技”双引擎教育品牌，实现品牌影响力与经济效益的双重突破。</p>
            </div>
            
            <p className="mt-12 text-slate-600 text-sm">© 2025 青少年数字媒体艺术课程. All rights reserved.</p>
          </FadeIn>
        </footer>
      </main>
    </div>
  );
};

export default App;