// app/page.tsx
'use client';

import React, { useState, useEffect } from 'react';
import { Moon, Star, Sparkles, Clock, Users, Award, ChevronRight } from 'lucide-react';

interface Lesson {
  id: number;
  title: string;
  description: string;
}

interface Benefit {
  title: string;
  description: string;
  icon: React.ReactNode;
}

interface Step {
  number: number;
  title: string;
  description: string;
}

export default function TarotLandingPage() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeLesson, setActiveLesson] = useState<number | null>(null);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const lessons: Lesson[] = [
    { id: 1, title: 'УРОК 1', description: 'Заглушка' },
    { id: 2, title: 'УРОК 2', description: 'Заглушка' },
    { id: 3, title: 'УРОК 3', description: 'Заглушка' },
    { id: 4, title: 'УРОК 4', description: 'Заглушка' },
    { id: 5, title: 'УРОК 5', description: 'Заглушка' },
    { id: 6, title: 'УРОК 6', description: 'Заглушка' },
    { id: 7, title: 'УРОК 7', description: 'Заглушка' },
    { id: 8, title: 'УРОК 8', description: 'Заглушка' },
    { id: 9, title: 'УРОК 9', description: 'Заглушка' }
  ];

  const benefits: Benefit[] = [
    {
      title: 'Навчися кидати карти',
      description: 'Розклад Минуле - Сьогодення - Майбутнє',
      icon: <Star className="w-8 h-8" />
    },
    {
      title: 'Вчися інтерпретувати',
      description: 'Структура розкладу, значення карт',
      icon: <Sparkles className="w-8 h-8" />
    },
    {
      title: 'Зануримось у спільноту',
      description: 'Підтримка базових знань',
      icon: <Users className="w-8 h-8" />
    },
    {
      title: 'Почни практикувати',
      description: 'Реальні розклади для практики',
      icon: <Award className="w-8 h-8" />
    }
  ];

  const steps: Step[] = [
    {
      number: 1,
      title: 'Навчіться тлумачити',
      description: 'Доступ до 9 уроків'
    },
    {
      number: 2,
      title: 'Отримуєте інтуїтивні поради',
      description: 'Власна інтерпретація карт'
    },
    {
      number: 3,
      title: 'Відразу застосовуєте',
      description: 'Практика з першого дня'
    },
    {
      number: 4,
      title: 'Отримуйте методичні кейси',
      description: 'Реальні приклади розкладів'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-950 via-purple-950 to-slate-950 text-white overflow-hidden">
      {/* Animated stars background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {[...Array(50)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full animate-pulse"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              opacity: Math.random() * 0.7 + 0.3
            }}
          />
        ))}
      </div>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-4 py-20">
        <div className={`max-w-6xl mx-auto text-center transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="flex justify-center mb-6">
            <Moon className="w-20 h-20 text-purple-400 animate-pulse" />
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-purple-400 via-pink-400 to-indigo-400 bg-clip-text text-transparent">
            Навчися читати Таро сучасно
          </h1>
          
          <p className="text-xl md:text-2xl mb-4 text-purple-200">
            без архаїчних трактатів 15 століття
          </p>
          
          <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
            Містичне знання для тих, хто почитає до розкладів тільки як інструмент самопізнання та керівництва інтуїцією
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <div className="bg-purple-900/30 backdrop-blur-sm border border-purple-500/30 rounded-lg px-6 py-3">
              <span className="text-2xl font-bold">650 грн</span>
            </div>
            <div className="bg-purple-900/30 backdrop-blur-sm border border-purple-500/30 rounded-lg px-6 py-3">
              <span className="text-2xl font-bold">1800 грн</span>
            </div>
          </div>

          <div className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 backdrop-blur-sm border border-purple-400/30 rounded-xl p-6 mb-8">
            <p className="text-sm mb-2 text-purple-300">ОТРИМАТИ ДОСТУП ЗІ ЗНИЖКОЮ 69%</p>
            <div className="text-5xl font-bold font-mono">
              00:00:00
            </div>
          </div>

          <button className="group bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-bold py-4 px-12 rounded-full text-lg transition-all duration-300 transform hover:scale-105 shadow-lg shadow-purple-500/50">
            Почати навчання
            <ChevronRight className="inline-block ml-2 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </section>

      {/* Program Section */}
      <section className="relative py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-purple-300 to-pink-300 bg-clip-text text-transparent">
            ПРОГРАМА
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {lessons.map((lesson) => (
              <div
                key={lesson.id}
                className="group bg-gradient-to-br from-purple-900/40 to-indigo-900/40 backdrop-blur-sm border border-purple-500/30 rounded-xl p-6 hover:border-purple-400/60 transition-all duration-300 hover:shadow-xl hover:shadow-purple-500/20 cursor-pointer transform hover:-translate-y-2"
                onMouseEnter={() => setActiveLesson(lesson.id)}
                onMouseLeave={() => setActiveLesson(null)}
              >
                <div className="bg-slate-700/50 rounded-lg h-40 mb-4 flex items-center justify-center overflow-hidden">
                  <div className={`transition-all duration-500 ${activeLesson === lesson.id ? 'scale-110' : 'scale-100'}`}>
                    <Star className="w-16 h-16 text-purple-400/50" />
                  </div>
                </div>
                
                <div className="bg-purple-700/50 rounded-full px-4 py-2 inline-block mb-3">
                  <span className="text-sm font-semibold">{lesson.title}</span>
                </div>
                
                <p className="text-gray-300">{lesson.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="relative py-20 px-4 bg-purple-950/30">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-purple-300 to-pink-300 bg-clip-text text-transparent">
            ЗАНУРИМОСЬ У ТВОЇ МАЙБУТНІ РЕЗУЛЬТАТИ
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-slate-800/50 to-purple-900/50 backdrop-blur-sm border border-purple-500/30 rounded-xl p-6 hover:border-purple-400/60 transition-all duration-300 hover:shadow-xl hover:shadow-purple-500/20 transform hover:-translate-y-2"
              >
                <div className="bg-purple-800/30 rounded-lg p-4 mb-4 inline-flex">
                  <div className="text-purple-300">{benefit.icon}</div>
                </div>
                
                <h3 className="text-lg font-bold mb-3">{benefit.title}</h3>
                <p className="text-gray-400 text-sm">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works Section */}
      <section className="relative py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-purple-300 to-pink-300 bg-clip-text text-transparent">
            ЯК ПРОХОДИТЬ НАВЧАННЯ?
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, index) => (
              <div
                key={index}
                className="relative bg-gradient-to-br from-purple-900/40 to-indigo-900/40 backdrop-blur-sm border border-purple-500/30 rounded-xl p-6 hover:border-purple-400/60 transition-all duration-300"
              >
                <div className="absolute -top-4 -left-4 w-12 h-12 bg-gradient-to-br from-purple-600 to-pink-600 rounded-full flex items-center justify-center text-2xl font-bold shadow-lg">
                  {step.number}
                </div>
                
                <div className="bg-slate-700/30 rounded-lg h-24 mb-4 flex items-center justify-center">
                  <Sparkles className="w-12 h-12 text-purple-400/50" />
                </div>
                
                <h3 className="text-lg font-bold mb-2">{step.title}</h3>
                <p className="text-gray-400 text-sm">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Author Section */}
      <section className="relative py-20 px-4 bg-purple-950/30">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-purple-300 to-pink-300 bg-clip-text text-transparent">
            ПРО АВТОРА
          </h2>
          
          <div className="bg-gradient-to-br from-slate-800/50 to-purple-900/50 backdrop-blur-sm border border-purple-500/30 rounded-xl p-8 md:p-12">
            <div className="flex flex-col md:flex-row gap-8 items-center">
              <div className="w-48 h-48 bg-slate-700/50 rounded-full flex-shrink-0" />
              
              <div>
                <p className="text-lg text-gray-300 mb-4">
                  Привіт! Я — автор цього курсу, практикую Таро вже 23 роки. Ґа-ха-ха! Ні! Просто жартую. Таро — це не "все обречено", не "магія", і точно не про загрозливий трактат 15-століття.
                </p>
                
                <p className="text-gray-400">
                  Це тестування, яким можна користуватись класно, якщо вміти почути цю підказку.
                </p>
                
                <div className="mt-6 p-4 bg-purple-800/30 rounded-lg border-l-4 border-purple-400">
                  <p className="text-xl font-bold text-purple-200 italic">
                    ТИ ОТРИМАЄШ НЕ ПЕРЕКАЗ ТРАКТАТІВ, А ЖИВИЙ ДОСВІД, ПЕРЕВІРЕНИЙ РОКАМИ ПРАКТИКИ. ПРОСТО. ЛЕГКО. СИСТЕМНО.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-8">
            ТВОЄ МІСЦЕ СКОРО БУДЕ ТУТ
            <span className="inline-block ml-4 text-purple-400">→</span>
          </h2>
          
          <button className="group bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-bold py-4 px-12 rounded-full text-lg transition-all duration-300 transform hover:scale-105 shadow-lg shadow-purple-500/50">
            Записатися на курс
            <ChevronRight className="inline-block ml-2 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative py-12 px-4 border-t border-purple-500/30">
        <div className="max-w-6xl mx-auto text-center text-gray-400">
          <p>© 2025 Курс Таро. Всі права захищені.</p>
        </div>
      </footer>
    </div>
  );
}