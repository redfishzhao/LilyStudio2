import React, { useState } from 'react';
import { Sparkles, Send, Loader2, Bot } from 'lucide-react';
import { getBeautyAdvice } from '../services/geminiService';
import { AIStatus } from '../types';

const AIConsultant: React.FC = () => {
  const [skinType, setSkinType] = useState('混合性');
  const [concern, setConcern] = useState('干燥');
  const [question, setQuestion] = useState('');
  const [response, setResponse] = useState('');
  const [status, setStatus] = useState<AIStatus>(AIStatus.IDLE);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.trim()) return;

    setStatus(AIStatus.LOADING);
    try {
      const advice = await getBeautyAdvice(skinType, concern, question);
      setResponse(advice);
      setStatus(AIStatus.SUCCESS);
    } catch (error) {
      setResponse("抱歉，我们的AI顾问暂时有点忙，请稍后再试。");
      setStatus(AIStatus.ERROR);
    }
  };

  return (
    <div className="bg-gradient-to-br from-brand-50 to-white rounded-2xl shadow-xl overflow-hidden border border-brand-100">
      <div className="p-6 bg-brand-600 text-white flex items-center gap-3">
        <Bot className="h-6 w-6" />
        <h3 className="text-xl font-serif font-semibold">Lumina AI 智能美肤顾问</h3>
      </div>
      
      <div className="p-6 md:p-8">
        <p className="text-stone-600 mb-6 text-sm leading-relaxed">
          不确定该选什么疗程？告诉我们的 AI 顾问您的皮肤状况，获取即时的专业护肤建议。
          <span className="block mt-2 text-xs text-stone-400">*此建议由 Gemini AI 生成，仅供参考。</span>
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-xs font-medium text-stone-500 uppercase tracking-wider mb-1">肤质</label>
            <select 
              value={skinType}
              onChange={(e) => setSkinType(e.target.value)}
              className="w-full rounded-lg border-stone-200 focus:border-brand-500 focus:ring-brand-500 text-sm py-2"
            >
              <option value="干性">干性皮肤</option>
              <option value="油性">油性皮肤</option>
              <option value="混合性">混合性皮肤</option>
              <option value="敏感性">敏感性皮肤</option>
              <option value="中性">中性皮肤</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-stone-500 uppercase tracking-wider mb-1">主要困扰</label>
            <select 
              value={concern}
              onChange={(e) => setConcern(e.target.value)}
              className="w-full rounded-lg border-stone-200 focus:border-brand-500 focus:ring-brand-500 text-sm py-2"
            >
              <option value="干燥">干燥缺水</option>
              <option value="痘痘">痘痘/粉刺</option>
              <option value="暗沉">肤色暗沉</option>
              <option value="抗衰老">细纹/抗衰老</option>
              <option value="色斑">色斑/色素沉着</option>
            </select>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-stone-500 uppercase tracking-wider mb-1">您想了解什么？</label>
            <textarea
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="例如：我应该怎么改善熬夜后的暗沉？"
              className="w-full rounded-lg border-stone-200 focus:border-brand-500 focus:ring-brand-500 text-sm min-h-[80px]"
              required
            />
          </div>
          
          <button
            type="submit"
            disabled={status === AIStatus.LOADING}
            className="w-full flex items-center justify-center gap-2 bg-stone-900 hover:bg-stone-800 text-white py-3 px-4 rounded-lg transition-all duration-200 disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {status === AIStatus.LOADING ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                正在思考中...
              </>
            ) : (
              <>
                <Sparkles className="h-4 w-4" />
                获取建议
              </>
            )}
          </button>
        </form>

        {response && (
          <div className="mt-6 p-4 bg-white rounded-lg border border-stone-100 shadow-sm animate-fade-in">
            <h4 className="font-serif font-medium text-brand-800 mb-2 flex items-center gap-2">
              <Sparkles className="h-4 w-4" /> 顾问建议:
            </h4>
            <p className="text-stone-600 text-sm leading-relaxed whitespace-pre-wrap">{response}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AIConsultant;