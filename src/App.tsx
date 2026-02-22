/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  CheckCircle2, 
  XCircle, 
  ChevronRight, 
  RotateCcw, 
  BookOpen, 
  Trophy,
  Filter,
  Info,
  ExternalLink,
  GraduationCap,
  Lightbulb,
  Play,
  ArrowRight
} from 'lucide-react';
import { QUESTIONS } from './data/questions';
import { Difficulty, Category, Question, UserAnswer } from './types';

export default function App() {
  const [gameStarted, setGameStarted] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<Record<string, Record<number, string>>>({});
  const [submitted, setSubmitted] = useState<Record<string, boolean>>({});
  const [showExplanation, setShowExplanation] = useState(false);
  const [showHint, setShowHint] = useState<Record<string, boolean>>({});
  const [difficultyFilter, setDifficultyFilter] = useState<Difficulty | 'All'>('All');
  const [categoryFilter, setCategoryFilter] = useState<Category | 'All'>('All');
  const [quizFinished, setQuizFinished] = useState(false);

  const filteredQuestions = useMemo(() => {
    return QUESTIONS.filter(q => {
      const diffMatch = difficultyFilter === 'All' || q.difficulty === difficultyFilter;
      const catMatch = categoryFilter === 'All' || q.category === categoryFilter;
      return diffMatch && catMatch;
    });
  }, [difficultyFilter, categoryFilter]);

  const currentQuestion = filteredQuestions[currentIndex];

  const handleStartGame = () => {
    if (filteredQuestions.length === 0) {
      alert('当前筛选条件下没有题目，请重新选择。');
      return;
    }
    setGameStarted(true);
  };

  const handleSelectOption = (blankId: number, option: string) => {
    if (submitted[currentQuestion.id]) return;
    
    setUserAnswers(prev => ({
      ...prev,
      [currentQuestion.id]: {
        ...(prev[currentQuestion.id] || {}),
        [blankId]: option
      }
    }));
  };

  const handleSubmit = () => {
    if (!currentQuestion) return;
    const answers = userAnswers[currentQuestion.id] || {};
    if (Object.keys(answers).length < currentQuestion.blanks.length) {
      alert('请完成所有空格后再提交！');
      return;
    }
    setSubmitted(prev => ({ ...prev, [currentQuestion.id]: true }));
    setShowExplanation(true);
  };

  const handleNext = () => {
    if (currentIndex < filteredQuestions.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setShowExplanation(false);
    } else {
      setQuizFinished(true);
    }
  };

  const handleReset = () => {
    setGameStarted(false);
    setCurrentIndex(0);
    setUserAnswers({});
    setSubmitted({});
    setShowExplanation(false);
    setShowHint({});
    setQuizFinished(false);
  };

  const toggleHint = () => {
    if (submitted[currentQuestion.id]) return;
    setShowHint(prev => ({
      ...prev,
      [currentQuestion.id]: !prev[currentQuestion.id]
    }));
  };

  const calculateScore = () => {
    let correctCount = 0;
    filteredQuestions.forEach(q => {
      const answers = userAnswers[q.id] || {};
      const isCorrect = q.blanks.every(b => answers[b.id] === b.correctAnswer);
      if (isCorrect) correctCount++;
    });
    return {
      score: correctCount,
      total: filteredQuestions.length,
      percentage: Math.round((correctCount / filteredQuestions.length) * 100)
    };
  };

  // Initial Screen
  if (!gameStarted) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6 bg-slate-50">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-xl w-full glass-card rounded-3xl p-10 shadow-2xl"
        >
          <div className="flex items-center gap-4 mb-8">
            <div className="w-14 h-14 bg-indigo-600 rounded-2xl flex items-center justify-center text-white shadow-lg">
              <GraduationCap size={32} />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-slate-800">GrammarMaster</h1>
              <p className="text-slate-500">开启你的英语语法进阶之旅</p>
            </div>
          </div>

          <div className="space-y-6 mb-10">
            <div className="space-y-3">
              <label className="text-sm font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                <Filter size={14} /> 选择难度
              </label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {['All', ...Object.values(Difficulty)].map(d => (
                  <button
                    key={d}
                    onClick={() => setDifficultyFilter(d as any)}
                    className={`px-4 py-3 rounded-xl border-2 font-medium transition-all ${
                      difficultyFilter === d 
                        ? 'bg-indigo-50 border-indigo-500 text-indigo-700' 
                        : 'bg-white border-slate-100 text-slate-500 hover:border-indigo-200'
                    }`}
                  >
                    {d === 'All' ? '全部' : d}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <label className="text-sm font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                <BookOpen size={14} /> 选择分类
              </label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {['All', ...Object.values(Category)].map(c => (
                  <button
                    key={c}
                    onClick={() => setCategoryFilter(c as any)}
                    className={`px-4 py-3 rounded-xl border-2 font-medium transition-all text-left ${
                      categoryFilter === c 
                        ? 'bg-indigo-50 border-indigo-500 text-indigo-700' 
                        : 'bg-white border-slate-100 text-slate-500 hover:border-indigo-200'
                    }`}
                  >
                    {c === 'All' ? '全部考点' : c}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-indigo-50 p-6 rounded-2xl mb-8 flex items-center justify-between">
            <div className="text-indigo-900">
              <span className="text-sm font-medium opacity-70">预计题目数量</span>
              <div className="text-2xl font-bold">{filteredQuestions.length} 题</div>
            </div>
            <button 
              onClick={handleStartGame}
              className="btn-primary flex items-center gap-2 shadow-indigo-200 shadow-lg"
            >
              开始练习 <Play size={18} fill="currentColor" />
            </button>
          </div>

          <p className="text-center text-xs text-slate-400">
            提示：你可以随时在练习过程中调整筛选条件
          </p>
        </motion.div>
      </div>
    );
  }

  if (quizFinished) {
    const { score, total, percentage } = calculateScore();
    return (
      <div className="min-h-screen flex items-center justify-center p-6">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full glass-card rounded-3xl p-8 text-center"
        >
          <div className="w-20 h-20 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <Trophy size={40} />
          </div>
          <h2 className="text-3xl font-bold mb-2">练习完成！</h2>
          <p className="text-slate-500 mb-8">你已经完成了本次语法挑战</p>
          
          <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="bg-slate-50 p-4 rounded-2xl">
              <div className="text-sm text-slate-400 uppercase tracking-wider font-semibold mb-1">得分</div>
              <div className="text-2xl font-bold text-indigo-600">{score} / {total}</div>
            </div>
            <div className="bg-slate-50 p-4 rounded-2xl">
              <div className="text-sm text-slate-400 uppercase tracking-wider font-semibold mb-1">正确率</div>
              <div className="text-2xl font-bold text-emerald-600">{percentage}%</div>
            </div>
          </div>

          <div className="space-y-4">
            <p className="text-slate-600 italic">
              {percentage >= 80 ? "太棒了！你的语法基础非常扎实。" : 
               percentage >= 60 ? "不错哦！再接再厉，查漏补缺。" : 
               "加油！多看解析，掌握核心规律。"}
            </p>
            <button onClick={handleReset} className="btn-primary w-full flex items-center justify-center gap-2">
              <RotateCcw size={20} /> 返回主页
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-20">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
          <button 
            onClick={handleReset}
            className="flex items-center gap-2 group"
          >
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white group-hover:scale-110 transition-transform">
              <GraduationCap size={20} />
            </div>
            <h1 className="font-bold text-xl tracking-tight text-slate-800">GrammarMaster</h1>
          </button>
          
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-sm font-medium text-slate-500 bg-slate-100 px-3 py-1 rounded-full">
              <span>进度:</span>
              <span className="text-indigo-600">{currentIndex + 1} / {filteredQuestions.length}</span>
            </div>
          </div>
        </div>
        {/* Progress Bar */}
        <div className="h-1 bg-slate-100 w-full overflow-hidden">
          <motion.div 
            className="h-full bg-indigo-500"
            initial={{ width: 0 }}
            animate={{ width: `${((currentIndex + 1) / filteredQuestions.length) * 100}%` }}
          />
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-8">
        {filteredQuestions.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Question Section */}
            <div className="lg:col-span-2 space-y-6">
              <motion.div 
                key={currentQuestion.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                      currentQuestion.difficulty === Difficulty.JUNIOR ? 'bg-emerald-100 text-emerald-700' :
                      currentQuestion.difficulty === Difficulty.MIDDLE ? 'bg-amber-100 text-amber-700' :
                      'bg-rose-100 text-rose-700'
                    }`}>
                      {currentQuestion.difficulty}
                    </span>
                    <span className="text-slate-300">|</span>
                    <span className="text-sm font-medium text-slate-500">{currentQuestion.category}</span>
                  </div>
                  
                  <button 
                    onClick={toggleHint}
                    disabled={submitted[currentQuestion.id]}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-bold transition-all ${
                      showHint[currentQuestion.id] 
                        ? 'bg-amber-100 text-amber-700' 
                        : 'bg-slate-100 text-slate-500 hover:bg-amber-50 hover:text-amber-600'
                    } disabled:opacity-30 disabled:pointer-events-none`}
                  >
                    <Lightbulb size={16} />
                    {showHint[currentQuestion.id] ? '隐藏提示' : '获取提示'}
                  </button>
                </div>

                <AnimatePresence>
                  {showHint[currentQuestion.id] && !submitted[currentQuestion.id] && (
                    <motion.div 
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="mb-6 overflow-hidden"
                    >
                      <div className="bg-amber-50 border border-amber-100 p-4 rounded-2xl text-amber-800 text-sm flex gap-3">
                        <Info size={18} className="shrink-0 mt-0.5" />
                        <p>{currentQuestion.blanks[0].hint}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="text-2xl md:text-3xl font-medium leading-relaxed text-slate-800 mb-10">
                  {currentQuestion.sentenceParts.map((part, i) => (
                    <React.Fragment key={i}>
                      {part}
                      {i < currentQuestion.blanks.length && (
                        <span className={`inline-flex items-center justify-center min-w-[120px] h-10 mx-2 border-b-2 transition-all ${
                          submitted[currentQuestion.id] 
                            ? (userAnswers[currentQuestion.id]?.[i] === currentQuestion.blanks[i].correctAnswer 
                                ? 'border-emerald-500 text-emerald-600' 
                                : 'border-rose-500 text-rose-600')
                            : (userAnswers[currentQuestion.id]?.[i] ? 'border-indigo-500 text-indigo-600' : 'border-slate-300 text-slate-400')
                        }`}>
                          {userAnswers[currentQuestion.id]?.[i] || '______'}
                        </span>
                      )}
                    </React.Fragment>
                  ))}
                </div>

                {/* Options */}
                <div className="space-y-8">
                  {currentQuestion.blanks.map((blank, bIdx) => (
                    <div key={bIdx}>
                      <p className="text-sm font-semibold text-slate-400 uppercase tracking-widest mb-4">选择正确答案</p>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                        {blank.options.map((option) => {
                          const isSelected = userAnswers[currentQuestion.id]?.[bIdx] === option;
                          const isCorrect = option === blank.correctAnswer;
                          const isSubmitted = submitted[currentQuestion.id];
                          
                          let btnClass = "p-4 rounded-2xl border-2 font-medium transition-all flex items-center justify-center gap-2 ";
                          if (isSubmitted) {
                            if (isCorrect) btnClass += "bg-emerald-50 border-emerald-500 text-emerald-700";
                            else if (isSelected) btnClass += "bg-rose-50 border-rose-500 text-rose-700";
                            else btnClass += "bg-white border-slate-100 text-slate-300";
                          } else {
                            if (isSelected) btnClass += "bg-indigo-50 border-indigo-500 text-indigo-700 shadow-md scale-105";
                            else btnClass += "bg-white border-slate-200 text-slate-600 hover:border-indigo-200 hover:bg-slate-50";
                          }

                          return (
                            <button
                              key={option}
                              disabled={isSubmitted}
                              onClick={() => handleSelectOption(bIdx, option)}
                              className={btnClass}
                            >
                              {option}
                              {isSubmitted && isCorrect && <CheckCircle2 size={16} />}
                              {isSubmitted && isSelected && !isCorrect && <XCircle size={16} />}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-12">
                  {!submitted[currentQuestion.id] ? (
                    <button 
                      onClick={handleSubmit}
                      className="btn-primary w-full flex items-center justify-center gap-2"
                    >
                      检查答案 <ArrowRight size={20} />
                    </button>
                  ) : (
                    <button 
                      onClick={handleNext}
                      className="btn-primary w-full flex items-center justify-center gap-2"
                    >
                      {currentIndex < filteredQuestions.length - 1 ? '下一题' : '查看最终结果'}
                      <ChevronRight size={20} />
                    </button>
                  )}
                </div>
              </motion.div>
            </div>

            {/* Explanation Section */}
            <div className="lg:col-span-1">
              <AnimatePresence mode="wait">
                {showExplanation ? (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 h-fit sticky top-24"
                  >
                    <div className="flex items-center gap-2 text-indigo-600 mb-6">
                      <BookOpen size={24} />
                      <h3 className="font-bold text-lg">详解卡片</h3>
                    </div>

                    <div className="space-y-6">
                      {currentQuestion.blanks.map((blank, idx) => (
                        <div key={idx} className="space-y-4">
                          <div className="p-4 bg-slate-50 rounded-2xl">
                            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">语法规则</h4>
                            <p className="text-slate-700 leading-relaxed">{blank.explanation.rule}</p>
                          </div>
                          
                          <div className="p-4 bg-emerald-50 rounded-2xl">
                            <h4 className="text-xs font-bold text-emerald-600 uppercase tracking-wider mb-2">经典例句</h4>
                            <p className="text-emerald-800 italic font-medium">"{blank.explanation.example}"</p>
                          </div>

                          <div className="p-4 bg-rose-50 rounded-2xl border border-rose-100">
                            <h4 className="text-xs font-bold text-rose-600 uppercase tracking-wider mb-2">易错点辨析</h4>
                            <p className="text-rose-800 text-sm">{blank.explanation.commonMistake}</p>
                          </div>
                        </div>
                      ))}

                      <div className="pt-4 border-t border-slate-100">
                        <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">相关复习</h4>
                        <div className="space-y-2">
                          {currentQuestion.tags.map(tag => (
                            <a 
                              key={tag}
                              href="#" 
                              className="flex items-center justify-between p-3 bg-slate-50 rounded-xl text-sm font-medium text-slate-600 hover:bg-indigo-50 hover:text-indigo-600 transition-all group"
                            >
                              <span>{tag} 专题复习</span>
                              <ExternalLink size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                            </a>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ) : (
                  <div className="hidden lg:flex flex-col items-center justify-center p-12 bg-slate-100/50 rounded-3xl border-2 border-dashed border-slate-200 text-slate-400 h-full min-h-[400px]">
                    <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-4 shadow-sm">
                      <BookOpen size={32} className="text-slate-200" />
                    </div>
                    <p className="text-center font-medium">提交答案后<br />查看详细解析</p>
                  </div>
                )}
              </AnimatePresence>
            </div>
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-3xl border border-slate-200">
            <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <RotateCcw className="text-slate-400" />
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-2">未找到符合条件的题目</h3>
            <p className="text-slate-500 mb-6">尝试调整筛选条件或重置练习</p>
            <button onClick={() => {setDifficultyFilter('All'); setCategoryFilter('All');}} className="btn-secondary">
              重置筛选
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
