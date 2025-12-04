import React from 'react';
import Navbar from './components/Navbar';
import AIConsultant from './components/AIConsultant';
import { 
  Sparkles, 
  Clock, 
  MapPin, 
  Phone, 
  Instagram, 
  Facebook, 
  Mail,
  Star,
  CheckCircle2,
  ArrowRight
} from 'lucide-react';
import { ServiceItem, TeamMember } from './types';

const App: React.FC = () => {
  
  const services: ServiceItem[] = [
    {
      id: '1',
      title: '深层水光护理',
      description: '采用高端玻尿酸精华，通过无创导入技术，瞬间提升肌肤含水量，恢复水润光泽。',
      price: '¥880',
      duration: '60分钟',
      image: 'https://picsum.photos/id/1/400/300'
    },
    {
      id: '2',
      title: '黄金微针焕肤',
      description: '结合射频能量与微针技术，刺激胶原蛋白再生，有效改善毛孔粗大、痘印及细纹。',
      price: '¥1,580',
      duration: '90分钟',
      image: 'https://picsum.photos/id/64/400/300'
    },
    {
      id: '3',
      title: '芳香精油SPA',
      description: '全身放松按摩，使用顶级进口有机精油，舒缓压力，调节身心平衡。',
      price: '¥680',
      duration: '75分钟',
      image: 'https://picsum.photos/id/1005/400/300'
    },
    {
      id: '4',
      title: '抗糖化紧致提拉',
      description: '针对暗沉松弛肌肤，使用抗糖化成分配合提拉手法，重塑面部轮廓。',
      price: '¥1,280',
      duration: '90分钟',
      image: 'https://picsum.photos/id/20/400/300'
    }
  ];

  const team: TeamMember[] = [
    {
      id: 't1',
      name: 'Sarah Lin',
      role: '创始人 & 首席美容顾问',
      bio: '拥有15年高端医美经验，持有国际CIDESCO美容文凭。',
      image: 'https://picsum.photos/id/338/300/300'
    },
    {
      id: 't2',
      name: 'Elena Wu',
      role: '高级皮肤管理师',
      bio: '专注于问题性肌肤修复，擅长制定个性化护肤方案。',
      image: 'https://picsum.photos/id/64/300/300'
    },
    {
      id: 't3',
      name: 'Jessica Chen',
      role: '芳疗专家',
      bio: 'IFA认证芳疗师，精通经络疏通与精油调配。',
      image: 'https://picsum.photos/id/437/300/300'
    }
  ];

  return (
    <div className="font-sans text-stone-800 bg-stone-50">
      <Navbar />

      {/* Hero Section */}
      <section id="home" className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://picsum.photos/id/250/1920/1080" 
            alt="Relaxing Spa Atmosphere" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-stone-900/30 backdrop-blur-[2px]"></div>
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <div className="inline-block mb-4 px-3 py-1 border border-white/50 rounded-full bg-white/10 backdrop-blur-sm text-white text-sm tracking-widest uppercase">
            EST. 2024
          </div>
          <h1 className="font-serif text-5xl md:text-7xl text-white font-bold mb-6 leading-tight drop-shadow-lg">
            唤醒肌肤 <br/> <span className="text-brand-200">原本的光芒</span>
          </h1>
          <p className="text-stone-100 text-lg md:text-xl mb-10 max-w-2xl mx-auto font-light">
            Lumina Beauty Studio 致力于为您提供最纯粹、科学的护肤体验。在这里，美丽不仅仅是外表，更是一种生活态度。
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#services" className="px-8 py-3 bg-brand-600 hover:bg-brand-700 text-white rounded-full font-medium transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center justify-center gap-2">
              探索服务 <ArrowRight className="h-4 w-4" />
            </a>
            <a href="#contact" className="px-8 py-3 bg-white hover:bg-stone-100 text-stone-900 rounded-full font-medium transition-all duration-300 shadow-lg">
              立即预约
            </a>
          </div>
        </div>
      </section>

      {/* Intro & AI Feature Section */}
      <section id="about" className="py-24 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2 space-y-6">
              <span className="text-brand-600 font-semibold tracking-wider text-sm uppercase">关于 Lumina</span>
              <h2 className="font-serif text-4xl md:text-5xl text-stone-900 leading-tight">
                科学护肤与<br/>艺术美学的完美融合
              </h2>
              <p className="text-stone-600 leading-relaxed text-lg">
                我们相信每个人都拥有独特的肌肤密码。Lumina 摒弃千篇一律的护肤流程，采用即时肌肤检测与专家定制方案相结合的方式，确保每一次护理都能精准触达肌肤需求。
              </p>
              
              <div className="space-y-3 pt-4">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="h-5 w-5 text-brand-500" />
                  <span className="text-stone-700">100% 进口一线院线产品</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="h-5 w-5 text-brand-500" />
                  <span className="text-stone-700">全员持证资深专家团队</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="h-5 w-5 text-brand-500" />
                  <span className="text-stone-700">私密舒适的独立护理空间</span>
                </div>
              </div>
            </div>
            
            <div className="lg:w-1/2 w-full">
               <AIConsultant />
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <span className="text-brand-600 font-semibold tracking-wider text-sm uppercase">我们的服务</span>
            <h2 className="font-serif text-4xl text-stone-900 mt-2 mb-4">奢宠护理项目</h2>
            <div className="w-24 h-1 bg-brand-300 mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service) => (
              <div key={service.id} className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full border border-stone-100">
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={service.image} 
                    alt={service.title} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-stone-900 shadow-sm">
                    {service.duration}
                  </div>
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="font-serif text-xl font-bold text-stone-900 mb-2">{service.title}</h3>
                  <p className="text-stone-600 text-sm mb-4 flex-1 leading-relaxed">
                    {service.description}
                  </p>
                  <div className="flex items-center justify-between pt-4 border-t border-stone-100 mt-auto">
                    <span className="text-brand-600 font-bold text-lg">{service.price}</span>
                    <button className="text-stone-400 hover:text-brand-600 transition-colors text-sm font-medium flex items-center gap-1">
                      预约 <ArrowRight className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-16 text-center">
            <button className="inline-flex items-center gap-2 px-6 py-3 border-2 border-stone-900 text-stone-900 rounded-full font-medium hover:bg-stone-900 hover:text-white transition-all duration-300">
              查看完整价目表
            </button>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section id="team" className="py-24 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <span className="text-brand-600 font-semibold tracking-wider text-sm uppercase">专家团队</span>
            <h2 className="font-serif text-4xl text-stone-900 mt-2">遇见您的美丽顾问</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {team.map((member) => (
              <div key={member.id} className="text-center group">
                <div className="relative w-48 h-48 mx-auto mb-6 rounded-full overflow-hidden border-4 border-brand-50 shadow-lg">
                  <img 
                    src={member.image} 
                    alt={member.name} 
                    className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition-all duration-500"
                  />
                </div>
                <h3 className="font-serif text-2xl font-bold text-stone-900 mb-1">{member.name}</h3>
                <p className="text-brand-600 font-medium text-sm uppercase tracking-wide mb-3">{member.role}</p>
                <p className="text-stone-500 text-sm max-w-xs mx-auto leading-relaxed">
                  {member.bio}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-brand-50/50">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="flex justify-center gap-1 text-yellow-400 mb-6">
            {[1,2,3,4,5].map(i => <Star key={i} fill="currentColor" className="h-6 w-6" />)}
          </div>
          <h3 className="font-serif text-2xl md:text-3xl text-stone-800 italic leading-relaxed mb-8">
            "这是我体验过最棒的护肤中心，不仅仅是环境优美，Sarah的手法非常专业，做完之后整个人都容光焕发。"
          </h3>
          <div className="flex items-center justify-center gap-4">
            <div className="h-12 w-12 rounded-full bg-stone-200 overflow-hidden">
              <img src="https://picsum.photos/id/65/100/100" alt="Client" className="w-full h-full object-cover" />
            </div>
            <div className="text-left">
              <p className="font-bold text-stone-900">Linda Wang</p>
              <p className="text-xs text-stone-500">Lumina 会员 2年</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-stone-900 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <h2 className="font-serif text-4xl mb-6">联系预约</h2>
              <p className="text-stone-400 mb-10 text-lg">
                准备好开启您的美丽之旅了吗？请填写表格或直接致电我们预约。我们期待您的光临。
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-white/10 p-3 rounded-full">
                    <MapPin className="h-6 w-6 text-brand-300" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">地址</h4>
                    <p className="text-stone-400">上海市静安区南京西路1266号<br/>恒隆广场 1期 2501室</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="bg-white/10 p-3 rounded-full">
                    <Phone className="h-6 w-6 text-brand-300" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">电话</h4>
                    <p className="text-stone-400">021-1234-5678</p>
                    <p className="text-stone-400">021-8765-4321</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-white/10 p-3 rounded-full">
                    <Clock className="h-6 w-6 text-brand-300" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">营业时间</h4>
                    <p className="text-stone-400">周一至周日: 10:00 - 21:00</p>
                  </div>
                </div>
              </div>

              <div className="flex gap-4 mt-10">
                <a href="#" className="p-3 bg-white/5 hover:bg-brand-600 rounded-full transition-colors duration-300">
                  <Instagram className="h-5 w-5" />
                </a>
                <a href="#" className="p-3 bg-white/5 hover:bg-brand-600 rounded-full transition-colors duration-300">
                  <Facebook className="h-5 w-5" />
                </a>
                <a href="#" className="p-3 bg-white/5 hover:bg-brand-600 rounded-full transition-colors duration-300">
                  <Mail className="h-5 w-5" />
                </a>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-8 text-stone-800 shadow-2xl">
              <h3 className="font-serif text-2xl font-bold mb-6">在线留言</h3>
              <form className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-stone-600 mb-1">姓名</label>
                    <input type="text" className="w-full rounded-lg border-stone-200 focus:border-brand-500 focus:ring-brand-500 bg-stone-50 p-2.5" placeholder="您的姓名" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-stone-600 mb-1">电话</label>
                    <input type="tel" className="w-full rounded-lg border-stone-200 focus:border-brand-500 focus:ring-brand-500 bg-stone-50 p-2.5" placeholder="联系电话" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-stone-600 mb-1">预约项目</label>
                  <select className="w-full rounded-lg border-stone-200 focus:border-brand-500 focus:ring-brand-500 bg-stone-50 p-2.5">
                    <option>请选择感兴趣的项目</option>
                    {services.map(s => <option key={s.id} value={s.id}>{s.title}</option>)}
                    <option>其他咨询</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-stone-600 mb-1">留言内容</label>
                  <textarea rows={4} className="w-full rounded-lg border-stone-200 focus:border-brand-500 focus:ring-brand-500 bg-stone-50 p-2.5" placeholder="请告诉我们您的需求或期望的预约时间..."></textarea>
                </div>
                <button type="button" className="w-full bg-stone-900 text-white font-bold py-3 rounded-lg hover:bg-stone-800 transition-colors duration-300">
                  发送预约请求
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-stone-950 text-stone-500 py-12 border-t border-stone-800">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
             <Sparkles className="h-5 w-5 text-brand-700" />
             <span className="font-serif text-xl font-bold text-stone-300">Lumina</span>
          </div>
          <div className="text-sm">
            &copy; 2024 Lumina Beauty Studio. All rights reserved.
          </div>
          <div className="flex gap-6 text-sm">
            <a href="#" className="hover:text-white transition-colors">隐私政策</a>
            <a href="#" className="hover:text-white transition-colors">服务条款</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;