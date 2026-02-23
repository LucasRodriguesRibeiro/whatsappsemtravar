
import React, { useState } from 'react';
import {
  MessageCircle,
  Smartphone,
  Check,
  AlertTriangle,
  Trash2,
  Settings,
  Download,
  Lock,
  ShieldCheck,
  X,
  Star
} from 'lucide-react';
import { Section } from './components/ui/Section';
import { Button } from './components/ui/Button';
import { Testimonial } from './components/Testimonial';
import { AccordionItem } from './components/Accordion';

function App() {
  const scrollToOffer = () => {
    const element = document.getElementById('offer');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="font-sans antialiased text-slate-900 selection:bg-[#25D366] selection:text-white pb-20 md:pb-0">

      {/* 🔵 DOBRA 1 – HERO (IMPACTO IMEDIATO) */}
      <Section theme="dark" maxWidth="max-w-6xl" className="pt-10 pb-20 md:pt-20 md:pb-32 bg-[#0F172A] relative overflow-hidden">
        {/* Abstract Background Elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#25D366] rounded-full filter blur-[120px] opacity-10"></div>
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-blue-500 rounded-full filter blur-[100px] opacity-10"></div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1 text-center md:text-left">
            <div className="inline-flex items-center bg-[#25D366]/20 text-[#25D366] px-4 py-1.5 rounded-full text-sm font-bold mb-6 border border-[#25D366]/30 animate-pulse">
              <span className="w-2 h-2 bg-[#25D366] rounded-full mr-2"></span>
              MÉTODO COMPROVADO
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-[1.1] mb-6 tracking-tight">
              SEU WHATSAPP <br className="hidden md:block" />
              <span className="text-[#25D366]">ESTÁ TRAVANDO?</span>
            </h1>

            <p className="text-lg md:text-xl text-slate-300 mb-8 leading-relaxed max-w-lg mx-auto md:mx-0">
              Lento, pesado ou com memória cheia? <br />
              <span className="text-white font-semibold">Resolva isso em até 1 hora — sem trocar de celular.</span>
            </p>

            <ul className="space-y-3 mb-10 text-left max-w-sm mx-auto md:mx-0">
              {[
                "Áudio não carrega",
                "Vídeo demora pra abrir",
                "Memória cheia toda hora"
              ].map((item, i) => (
                <li key={i} className="flex items-center text-slate-200">
                  <div className="w-6 h-6 rounded-full bg-red-500/20 flex items-center justify-center mr-3 flex-shrink-0">
                    <X className="w-4 h-4 text-red-500" />
                  </div>
                  {item}
                </li>
              ))}
            </ul>



            <div className="mt-6 flex items-center justify-center md:justify-start space-x-4">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className="w-8 h-8 rounded-full border-2 border-[#0F172A] bg-slate-700 overflow-hidden">
                    <img src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="User" className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
              <div className="text-sm text-slate-400">
                <span className="text-yellow-400 font-bold">4.9/5</span> de satisfação
              </div>
            </div>
          </div>

          <div className="order-1 md:order-2 flex justify-center relative">
            {/* Mockup Realista CSS */}
            <div className="relative w-64 md:w-72 h-[500px] bg-slate-900 rounded-[3rem] border-8 border-slate-800 shadow-2xl z-10 overflow-hidden">
              <div className="absolute top-0 w-full h-full bg-white flex flex-col">
                {/* Simulated Screen */}
                <div className="bg-[#075E54] h-16 flex items-center px-4 shadow-md">
                  <div className="w-8 h-8 rounded-full bg-white/20"></div>
                  <div className="ml-3 h-3 w-24 bg-white/20 rounded"></div>
                </div>
                <div className="flex-1 bg-[#ECE5DD] p-4 flex flex-col justify-end relative overflow-hidden">
                  {/* Messages */}
                  <div className="bg-white p-3 rounded-lg rounded-tl-none shadow-sm mb-3 max-w-[80%] self-start animate-fade-in-up">
                    <div className="h-2 w-full bg-slate-200 rounded mb-2"></div>
                    <div className="h-2 w-2/3 bg-slate-200 rounded"></div>
                  </div>
                  <div className="bg-[#DCF8C6] p-3 rounded-lg rounded-tr-none shadow-sm mb-3 max-w-[80%] self-end">
                    <div className="h-2 w-full bg-green-200 rounded mb-2"></div>
                    <div className="h-2 w-2/3 bg-green-200 rounded"></div>
                  </div>

                  {/* Overlay Alert */}
                  <div className="absolute inset-0 bg-black/60 flex items-center justify-center p-6 backdrop-blur-[1px]">
                    <div className="bg-white rounded-xl p-5 shadow-2xl w-full text-center transform scale-110">
                      <AlertTriangle className="w-10 h-10 text-red-500 mx-auto mb-2" />
                      <h3 className="font-bold text-slate-800">WhatsApp Parou</h3>
                      <p className="text-xs text-slate-500 mt-1 mb-3">O aplicativo não está respondendo.</p>
                      <div className="flex gap-2">
                        <div className="flex-1 py-2 bg-slate-100 rounded text-xs font-bold text-slate-600">Aguardar</div>
                        <div className="flex-1 py-2 bg-red-500 rounded text-xs font-bold text-white shadow-lg shadow-red-500/30">Fechar</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Book Behind */}
            <div className="absolute -right-4 top-20 w-56 h-72 bg-gradient-to-br from-[#25D366] to-[#128C7E] rounded-l-lg rounded-r-2xl transform rotate-6 shadow-2xl border-l-4 border-white/20 flex flex-col items-center justify-center p-6 text-center z-0">
              <ShieldCheck className="w-12 h-12 text-white mb-2 opacity-80" />
              <h3 className="text-white font-extrabold text-xl leading-tight">GUIA<br />WHATSAPP<br />DESTRAVADO</h3>
              <div className="mt-4 bg-white/20 px-3 py-1 rounded text-white text-xs font-mono">Edição 2026</div>
            </div>
          </div>
        </div>
      </Section>

      {/* 🔵 DOBRA 2 – PROVA SOCIAL VISUAL */}
      <Section theme="light" className="bg-slate-50">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900">
            Mais de <span className="text-[#25D366]">1.000 pessoas</span> já resolveram
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <Testimonial
            name="Dona Maria"
            text="Meu filho ia comprar outro celular pra mim. Com esse guia eu limpei tudo e nem precisei gastar nada."
            time="10:41"
            avatarColor="bg-purple-600"
          />
          <Testimonial
            name="Carlos Pereira"
            text="Muito simples de entender. Fiz passo a passo e liberou 7GB de memória. O celular ficou novo."
            time="14:55"
            avatarColor="bg-blue-600"
          />
          <Testimonial
            name="Juliana S."
            text="Eu não sabia que os grupos guardavam tanta coisa escondida. Agora meu WhatsApp abre na hora!"
            time="09:12"
            avatarColor="bg-green-600"
          />
        </div>
      </Section>

      {/* 🔵 DOBRA 3 – IDENTIFICAÇÃO EMOCIONAL */}
      <Section theme="light">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-slate-800">
            Você já pensou isso essa semana?
          </h2>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              "Meu WhatsApp está travando de novo.",
              "Esse celular está ficando velho.",
              "Não aguento mais memória cheia."
            ].map((text, i) => (
              <div key={i} className="bg-white p-6 rounded-xl border-l-4 border-[#25D366] shadow-lg hover:shadow-xl transition-shadow relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                  <MessageCircle className="w-12 h-12 text-[#25D366]" />
                </div>
                <p className="font-medium text-lg text-slate-700 italic relative z-10">"{text}"</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* 🔵 DOBRA 4 – DIAGNÓSTICO (ALÍVIO) */}
      <Section theme="dark" className="bg-[#0F172A] relative overflow-hidden">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="bg-red-500/10 text-red-400 font-bold px-3 py-1 rounded inline-block mb-4 text-sm uppercase tracking-wide">
              A verdade que ninguém te conta
            </div>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
              O problema quase <br /> <span className="text-red-500">nunca é o celular.</span>
            </h2>
            <p className="text-lg text-slate-300 mb-6 leading-relaxed">
              O WhatsApp acumula fotos, vídeos e arquivos "fantasmas" todos os dias sem você ver.
              Principalmente naqueles grupos de família e amigos.
            </p>
            <p className="text-lg text-slate-300 border-l-4 border-[#25D366] pl-4 italic">
              É como tentar colocar água em um balde que já está cheio. Vai transbordar (travar).
            </p>
          </div>
          <div className="flex justify-center">
            <div className="bg-slate-800 p-8 rounded-2xl border border-slate-700 w-full max-w-md relative">
              <div className="absolute -top-3 -right-3 bg-red-500 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold animate-ping opacity-75">!</div>
              <div className="space-y-4">
                <div className="h-2 bg-slate-700 rounded-full w-full overflow-hidden">
                  <div className="h-full bg-red-500 w-[95%]"></div>
                </div>
                <div className="flex justify-between text-sm text-slate-400">
                  <span>Armazenamento</span>
                  <span className="text-red-400 font-bold">98% Cheio</span>
                </div>

                <div className="grid grid-cols-4 gap-2 mt-6">
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(i => (
                    <div key={i} className="aspect-square bg-slate-700 rounded flex items-center justify-center">
                      <span className="w-1.5 h-1.5 bg-slate-500 rounded-full"></span>
                    </div>
                  ))}
                </div>
                <p className="text-center text-xs text-slate-500 mt-2">Milhares de arquivos inúteis ocultos</p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* 🔵 DOBRA 5 – CICLO DA LENTIDÃO (VISUAL) */}
      <Section theme="light" className="bg-gradient-to-b from-slate-50 to-white">
        <h2 className="text-2xl font-bold text-center mb-12 text-slate-500 uppercase tracking-widest text-sm">Entenda o Ciclo da Lentidão</h2>

        <div className="flex flex-col md:flex-row justify-between items-center max-w-5xl mx-auto relative md:px-10">
          {/* Connecting Line (Desktop) */}
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-1 bg-slate-200 -z-0 transform -translate-y-1/2"></div>

          {[
            { icon: Smartphone, label: "Uso Diário", color: "text-blue-500", bg: "bg-blue-100" },
            { icon: Download, label: "Acúmulo Invisível", color: "text-amber-500", bg: "bg-amber-100" },
            { icon: DatabaseIcon, label: "Memória Cheia", color: "text-orange-500", bg: "bg-orange-100" },
            { icon: AlertTriangle, label: "Travamento", color: "text-red-500", bg: "bg-red-100" },
            { icon: X, label: "Estresse", color: "text-slate-800", bg: "bg-slate-200" },
          ].map((step, i) => (
            <div key={i} className="relative z-10 flex flex-col items-center mb-8 md:mb-0 w-32">
              <div className={`w-16 h-16 rounded-full ${step.bg} flex items-center justify-center mb-3 shadow-lg border-4 border-white transition-transform hover:scale-110`}>
                <step.icon className={`w-8 h-8 ${step.color}`} />
              </div>
              <span className="font-bold text-slate-700 text-sm md:text-base text-center">{step.label}</span>
              {i < 4 && (
                <div className="md:hidden h-8 w-1 bg-slate-200 my-2"></div>
              )}
            </div>
          ))}
        </div>
      </Section>

      {/* 🔵 DOBRA 6 – COMO FUNCIONA (3 PASSOS) */}
      <Section theme="light">
        <h2 className="text-3xl md:text-5xl font-bold text-center mb-16">
          Como funciona?
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center group p-6 rounded-2xl hover:bg-slate-50 transition-colors">
            <div className="w-20 h-20 mx-auto bg-[#25D366]/10 rounded-full flex items-center justify-center mb-6 group-hover:bg-[#25D366] transition-colors">
              <Smartphone className="w-10 h-10 text-[#25D366] group-hover:text-white" />
            </div>
            <h3 className="text-xl font-bold mb-3">1. Acesse</h3>
            <p className="text-slate-600">Aprenda exatamente onde clicar nos menus do seu celular.</p>
          </div>
          <div className="text-center group p-6 rounded-2xl hover:bg-slate-50 transition-colors">
            <div className="w-20 h-20 mx-auto bg-blue-100 rounded-full flex items-center justify-center mb-6 group-hover:bg-blue-500 transition-colors">
              <Trash2 className="w-10 h-10 text-blue-500 group-hover:text-white" />
            </div>
            <h3 className="text-xl font-bold mb-3">2. Limpe</h3>
            <p className="text-slate-600">Apague só o que é inútil com segurança total.</p>
          </div>
          <div className="text-center group p-6 rounded-2xl hover:bg-slate-50 transition-colors">
            <div className="w-20 h-20 mx-auto bg-purple-100 rounded-full flex items-center justify-center mb-6 group-hover:bg-purple-500 transition-colors">
              <Settings className="w-10 h-10 text-purple-500 group-hover:text-white" />
            </div>
            <h3 className="text-xl font-bold mb-3">3. Configure</h3>
            <p className="text-slate-600">Evite novos travamentos com nosso ajuste secreto.</p>
          </div>
        </div>
      </Section>

      {/* 🔵 DOBRA 7 – O QUE VOCÊ RECEBE */}
      <Section theme="dark" className="bg-[#0F172A]">
        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-3xl font-bold text-white mb-8">O que você recebe:</h2>
            <ul className="space-y-4">
              {[
                "Guia Prático Anti-Travamento",
                "Lista de Arquivos Seguros para Apagar",
                "Manual de Configuração Leve"
              ].map((item, i) => (
                <li key={i} className="flex items-center text-lg text-slate-200 bg-slate-800/50 p-3 rounded-lg border border-slate-700">
                  <Check className="w-6 h-6 text-[#25D366] mr-4 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-8 bg-[#25D366]/10 border border-[#25D366] rounded-xl p-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-[#25D366] text-[#0F172A] text-xs font-bold px-3 py-1 rounded-bl-lg">BÔNUS GRÁTIS</div>
              <h3 className="font-bold text-[#25D366] text-xl mb-2 flex items-center">
                <Star className="w-5 h-5 mr-2 fill-[#25D366]" />
                Bônus Exclusivos
              </h3>
              <ul className="space-y-2 text-slate-300">
                <li className="flex items-center"><span className="w-1.5 h-1.5 bg-[#25D366] rounded-full mr-2"></span> Checklist de Manutenção Semanal</li>
                <li className="flex items-center"><span className="w-1.5 h-1.5 bg-[#25D366] rounded-full mr-2"></span> Segredos da Bateria Duradoura</li>
                <li className="flex items-center"><span className="w-1.5 h-1.5 bg-[#25D366] rounded-full mr-2"></span> Lista de Golpes 2026</li>
                <li className="flex items-center"><span className="w-1.5 h-1.5 bg-[#25D366] rounded-full mr-2"></span> Como não cair em golpes no celular</li>
              </ul>
            </div>
          </div>

          <div className="flex items-center justify-center">
            {/* Small Mockup Visual */}
            <div className="relative group">
              <div className="absolute inset-0 bg-[#25D366] blur-3xl opacity-20 rounded-full group-hover:opacity-30 transition-opacity"></div>
              <div className="w-64 h-80 bg-slate-800 rounded-lg shadow-2xl border-4 border-slate-700 relative transform rotate-3 hover:rotate-0 transition-transform duration-500 overflow-hidden flex flex-col">
                <div className="bg-[#25D366] text-slate-900 overflow-hidden py-12 px-6 text-center flex-1 flex flex-col justify-center items-center">
                  <Smartphone className="w-16 h-16 text-slate-900 mb-4" />
                  <h4 className="font-black text-2xl uppercase leading-none">Guia <br />Destrava <br />Zap</h4>
                </div>
                <div className="bg-slate-900 p-4 text-center">
                  <p className="text-white text-xs">Material Digital PDF</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* 🔵 DOBRA 8 – PRA QUEM É */}
      <Section theme="light" className="bg-slate-50">
        <h2 className="text-3xl font-bold text-center mb-10">Para quem é isso?</h2>
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8">
            <ul className="space-y-4 mb-8">
              {[
                "Para quem está com WhatsApp travando",
                "Para quem recebe aviso de memória cheia",
                "Para quem não entende de tecnologia",
                "Para quem não quer perder fotos dos netos/filhos"
              ].map((item, i) => (
                <li key={i} className="flex items-start">
                  <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center mr-3 mt-0.5">
                    <Check className="w-4 h-4 text-green-600" />
                  </div>
                  <span className="text-lg text-slate-700">{item}</span>
                </li>
              ))}
            </ul>
            <p className="text-center font-bold text-slate-900 bg-slate-100 py-3 rounded-lg">
              Se você se identificou com 2 itens, isso é para você.
            </p>
          </div>
        </div>
      </Section>

      {/* 🔵 DOBRA 9 – ANCORAGEM + PREÇO */}
      <Section theme="light" id="offer">
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="bg-red-50 p-6 rounded-2xl border border-red-100 opacity-75">
              <h3 className="font-bold text-red-800 text-lg mb-4">Levar no técnico</h3>
              <div className="text-4xl font-bold text-slate-900 mb-2">R$ 250</div>
              <p className="text-sm text-red-600 mb-4">+ Risco de perder seus dados</p>
              <X className="w-12 h-12 text-red-200 mx-auto" />
            </div>

            <div className="bg-[#25D366]/10 p-6 rounded-2xl border-2 border-[#25D366] transform scale-105 shadow-xl relative bg-white">
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-[#25D366] text-white px-4 py-1 rounded-full text-sm font-bold shadow-lg whitespace-nowrap">
                MELHOR OPÇÃO
              </div>
              <h3 className="font-bold text-green-800 text-lg mb-4">Nosso Guia Completo</h3>
              <div className="text-4xl font-bold text-slate-900 mb-2">R$ 19,90</div>
              <p className="text-sm text-green-600 mb-4">Você mesmo faz em casa</p>
              <Check className="w-12 h-12 text-green-500 mx-auto" />
            </div>
          </div>

          <div className="text-center max-w-lg mx-auto">
            <p className="text-slate-500 mb-2">Hoje você não paga <span className="line-through decoration-red-500">R$248</span></p>
            <div className="text-6xl font-black text-slate-900 mb-2 tracking-tighter">
              R$ 19,90
            </div>
            <p className="text-slate-600 font-medium mb-8">ou em até 2x de R$ 9,95</p>

            <Button onClick={() => window.location.href = 'https://pay.hotmart.com/T104309163R?off=7o9k0p9q'} fullWidth pulse className="bg-green-600 hover:bg-green-700 text-white shadow-green-500/50 mb-6 text-xl py-5">
              QUERO RESOLVER AGORA
            </Button>

            <div className="flex justify-center gap-4 text-xs text-slate-500 font-medium">
              <span className="flex items-center"><Lock className="w-3 h-3 mr-1" /> Compra Segura</span>
              <span className="flex items-center"><ShieldCheck className="w-3 h-3 mr-1" /> Garantia 7 Dias</span>
              <span className="flex items-center"><Smartphone className="w-3 h-3 mr-1" /> Android e iPhone</span>
            </div>
          </div>
        </div>
      </Section>

      {/* 🔵 DOBRA 10 – CONVERSA SÉRIA */}
      <Section theme="dark" className="bg-[#0F172A] text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold mb-8">Deixa eu te perguntar uma coisa...</h2>
          <div className="space-y-6 text-xl text-slate-300">
            <p>Quantas vezes seu celular travou <span className="text-white font-bold">só essa semana</span>?</p>
            <p>Quanto estresse isso já te causou?</p>
            <div className="w-16 h-1 bg-[#25D366] mx-auto rounded-full my-8"></div>
            <p className="font-medium text-white">
              Você pode continuar passando raiva todo dia... <br />
              Ou resolver isso hoje por um valor menor que uma pizza.
            </p>
          </div>
        </div>
      </Section>

      {/* 🔵 DOBRA 11 – AUTORIDADE SIMPLES */}
      <Section theme="light">
        <div className="max-w-3xl mx-auto text-center">
          <div className="w-20 h-20 bg-slate-100 rounded-full mx-auto flex items-center justify-center mb-6">
            <ShieldCheck className="w-10 h-10 text-slate-400" />
          </div>
          <p className="text-xl md:text-2xl text-slate-700 leading-relaxed font-medium mb-8">
            "Esse material foi criado depois de ajudar centenas de pessoas comuns a resolverem exatamente esse problema."
          </p>
          <p className="text-slate-500 mb-8">
            Sem linguagem técnica. Sem complicação. Direto ao ponto.
          </p>
          <Button onClick={scrollToOffer} className="md:w-auto px-10">
            QUERO MEU WHATSAPP FUNCIONANDO AGORA
          </Button>
        </div>
      </Section>

      {/* 🔵 DOBRA 12 – FAQ + RODAPÉ */}
      <Section theme="light" className="bg-slate-50">
        <h2 className="text-3xl font-bold text-center mb-10">Dúvidas Frequentes</h2>
        <div className="max-w-2xl mx-auto mb-20">
          <AccordionItem question="Funciona para iPhone?" answer="Sim, funciona para todos os modelos de iPhone." />
          <AccordionItem question="Vou perder minhas fotos?" answer="Não! O guia ensina exatamente como limpar sem apagar suas memórias importantes." />
          <AccordionItem question="Preciso instalar algo?" answer="Não, você vai usar apenas as ferramentas que já existem no seu celular." />
          <AccordionItem question="Tem garantia?" answer="Sim, garantia incondicional de 7 dias. Se não funcionar, devolvemos seu dinheiro." />
        </div>

        <footer className="border-t border-slate-200 pt-10 text-center text-slate-400 text-sm">
          <div className="flex justify-center space-x-4 mb-4 opacity-50">
            <Smartphone className="w-5 h-5" />
            <Lock className="w-5 h-5" />
            <ShieldCheck className="w-5 h-5" />
          </div>
          <p className="mb-2">&copy; 2026 WhatsApp Sem Travar. Todos os direitos reservados.</p>
          <p className="text-xs">Este site não possui vínculo com o Facebook Inc.</p>
        </footer>
      </Section>

    </div>
  );
}

function DatabaseIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <ellipse cx="12" cy="5" rx="9" ry="3" />
      <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
      <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
    </svg>
  );
}

export default App;