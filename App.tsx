import React, { useState, useEffect } from 'react';
import {
  Smartphone,
  AlertTriangle,
  CheckCircle2,
  Trash2,
  ShieldCheck,
  Settings,
  Download,
  Lock,
  Menu,
  X,
  BatteryWarning,
  Hourglass,
  FileX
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
    <div className="min-h-screen font-sans selection:bg-[#25D366] selection:text-white">

      {/* 1. HERO - HEADLINE (DARK) */}
      <Section theme="dark" className="pt-8 md:pt-16 pb-16 text-center">
        <div className="inline-block bg-[#25D366] text-slate-900 font-bold px-3 py-1 rounded-full text-xs md:text-sm mb-6 uppercase tracking-wider animate-pulse">
          Método Comprovado
        </div>
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 leading-tight">
          WhatsApp <span className="text-[#25D366]">travando, lento ou com memória cheia?</span>
        </h1>
        <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-2xl mx-auto leading-relaxed">
          Resolva travamentos, lentidão e memória cheia em até 1 hora — <span className="text-white font-semibold underline decoration-[#25D366]">sem precisar trocar de celular</span>.
        </p>

        <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 max-w-lg mx-auto mb-10 text-left shadow-2xl">
          <p className="text-gray-400 text-sm mb-4 font-bold uppercase tracking-wide">Se o seu WhatsApp:</p>
          <ul className="space-y-3">
            <li className="flex items-center text-white"><Hourglass className="text-red-500 w-5 h-5 mr-3" /> Demora pra abrir</li>
            <li className="flex items-center text-white"><AlertTriangle className="text-red-500 w-5 h-5 mr-3" /> Trava quando você envia áudio</li>
            <li className="flex items-center text-white"><FileX className="text-red-500 w-5 h-5 mr-3" /> Não carrega vídeo</li>
            <li className="flex items-center text-white"><BatteryWarning className="text-red-500 w-5 h-5 mr-3" /> Fecha sozinho</li>
          </ul>
        </div>

        <div className="flex flex-col items-center gap-4">
          {/* Mockup Representation */}
          <div className="relative w-48 h-64 bg-gradient-to-br from-green-500 to-slate-700 rounded-lg shadow-2xl transform -rotate-2 border border-white/20 flex items-center justify-center mb-6">
            <div className="text-center">
              <Smartphone className="w-16 h-16 text-white mx-auto mb-2" />
              <span className="text-white font-bold block">GUIA</span>
              <span className="text-white text-xs">WhatsApp Destravado</span>
            </div>
            <div className="absolute -right-12 bottom-4 bg-white text-slate-900 px-3 py-1 rounded shadow-lg font-bold text-sm transform rotate-6">
              Simples, Fácil e Prático
            </div>
          </div>

          <p className="text-lg md:text-xl text-white font-medium mt-4 bg-slate-800/50 px-6 py-3 rounded-full border border-slate-700">
            <span className="text-[#25D366] font-bold">Pessoas de 8 a 65 anos</span> conseguem fazer
          </p>
        </div>
      </Section>

      {/* 2. SOCIAL PROOF (LIGHT) */}
      <Section theme="light" className="text-center">
        <h2 className="text-2xl md:text-3xl font-bold mb-8 text-slate-800">
          Mais de <span className="text-[#128C7E]">1.000 pessoas</span> já resolveram
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          <Testimonial
            name="Maria Helena"
            text="Meu WhatsApp estava travando todo dia. Em 40 minutos resolvi. Deus abençoe!"
            time="10:42"
            image="https://picsum.photos/100/100?random=1"
          />
          <Testimonial
            name="Seu João"
            text="Eu achava que precisava trocar de celular. Economizei uns 2 mil reais com esse guia."
            time="14:15"
            image="https://picsum.photos/100/100?random=2"
          />
          <Testimonial
            name="Ana Paula"
            text="Liberou quase 6GB no meu telefone. Agora consigo ver as fotos dos meus netos."
            time="09:30"
            image="https://picsum.photos/100/100?random=3"
          />
        </div>
      </Section>

      {/* 3. AGITATION - STONE IN SHOE (DARK) */}
      <Section theme="dark">
        <h2 className="text-3xl font-bold mb-8 text-center">Você já se pegou pensando...</h2>
        <div className="space-y-4 max-w-2xl mx-auto">
          {[
            "“Meu WhatsApp está travando de novo.”",
            "“Esse celular está ficando velho.”",
            "“Áudio não carrega... que ódio.”",
            "“Toda hora aparece memória cheia.”",
            "“Não aguento mais isso.”"
          ].map((thought, idx) => (
            <div key={idx} className="bg-slate-800 p-4 rounded-lg border-l-4 border-red-500 italic text-gray-200">
              {thought}
            </div>
          ))}
        </div>
        <p className="text-center text-xl mt-8 text-gray-300 font-medium">
          Se parece que estamos falando com você... <br className="md:hidden" /> <span className="text-white">é porque estamos.</span>
        </p>
      </Section>

      {/* 4. DIAGNOSIS (LIGHT) */}
      <Section theme="light">
        <div className="flex flex-col md:flex-row items-center gap-10">
          <div className="flex-1">
            <h2 className="text-3xl font-bold mb-6 leading-tight">
              O problema <span className="text-red-600 underline decoration-red-200">não é seu celular</span>.
            </h2>
            <p className="text-lg text-gray-700 mb-4">
              É o acúmulo invisível do WhatsApp. <span className="font-bold">A culpa não é sua.</span>
            </p>
            <div className="space-y-4 mt-6">
              <div className="flex">
                <div className="bg-red-100 p-2 rounded-full h-fit mr-4">
                  <span className="font-bold text-red-600">1</span>
                </div>
                <p className="text-gray-600">O WhatsApp salva tudo automaticamente sem você pedir.</p>
              </div>
              <div className="flex">
                <div className="bg-red-100 p-2 rounded-full h-fit mr-4">
                  <span className="font-bold text-red-600">2</span>
                </div>
                <p className="text-gray-600">Grupos acumulam milhares de arquivos "escondidos".</p>
              </div>
              <div className="flex">
                <div className="bg-red-100 p-2 rounded-full h-fit mr-4">
                  <span className="font-bold text-red-600">3</span>
                </div>
                <p className="text-gray-600">Fotos e vídeos ficam duplicados na memória.</p>
              </div>
            </div>
          </div>
          <div className="flex-1 bg-white p-6 rounded-xl shadow-lg border border-gray-100">
            <div className="text-center mb-4">
              <AlertTriangle className="w-16 h-16 text-yellow-500 mx-auto mb-2" />
              <p className="font-bold text-gray-800">Ciclo da Lentidão</p>
            </div>
            <p className="text-gray-600 text-center italic">
              "Você nunca aprendeu como limpar do jeito certo. E ninguém te ensinou."
            </p>
          </div>
        </div>
      </Section>

      {/* 5. HOW IT WORKS (DARK) */}
      <Section theme="dark">
        <h2 className="text-3xl font-bold text-center mb-12">Em 3 passos simples você resolve</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 text-center hover:border-[#25D366] transition-colors">
            <div className="w-12 h-12 bg-[#25D366] rounded-full flex items-center justify-center text-slate-900 font-bold text-xl mx-auto mb-4">1</div>
            <h3 className="text-xl font-bold mb-2">Acesse</h3>
            <p className="text-gray-400">Você aprende onde clicar no WhatsApp (menu secreto).</p>
          </div>
          <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 text-center hover:border-[#25D366] transition-colors">
            <div className="w-12 h-12 bg-[#25D366] rounded-full flex items-center justify-center text-slate-900 font-bold text-xl mx-auto mb-4">2</div>
            <h3 className="text-xl font-bold mb-2">Limpe</h3>
            <p className="text-gray-400">Apague apenas o que é inútil com total segurança.</p>
          </div>
          <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 text-center hover:border-[#25D366] transition-colors">
            <div className="w-12 h-12 bg-[#25D366] rounded-full flex items-center justify-center text-slate-900 font-bold text-xl mx-auto mb-4">3</div>
            <h3 className="text-xl font-bold mb-2">Configure</h3>
            <p className="text-gray-400">Ative as proteções para nunca mais travar de novo.</p>
          </div>
        </div>
        <div className="mt-10 flex flex-wrap justify-center gap-4 text-sm font-semibold text-gray-400">
          <span className="flex items-center"><CheckCircle2 className="w-4 h-4 mr-1 text-[#25D366]" /> Sem termos técnicos</span>
          <span className="flex items-center"><CheckCircle2 className="w-4 h-4 mr-1 text-[#25D366]" /> Sem risco</span>
          <span className="flex items-center"><CheckCircle2 className="w-4 h-4 mr-1 text-[#25D366]" /> Sem apagar conversas importantes</span>
        </div>
      </Section>

      {/* 6. DELIVERABLES (LIGHT) */}
      <Section theme="light">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-10">Tudo o que você vai receber</h2>
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-200">
          <div className="p-8">
            <ul className="space-y-4 mb-8">
              {[
                "Guia passo a passo com imagens (PDF)",
                "Aula prática em vídeo mostrando onde clicar",
                "Método de limpeza inteligente",
                "Configurações essenciais anti-travamento",
                "Lista do que nunca apagar",
                "Checklist de manutenção semanal"
              ].map((item, i) => (
                <li key={i} className="flex items-center text-lg text-gray-700">
                  <CheckCircle2 className="text-[#25D366] w-6 h-6 mr-3 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>

            <div className="bg-green-50 p-6 rounded-xl border border-green-100">
              <span className="bg-[#25D366] text-white text-xs font-bold px-2 py-1 rounded uppercase mb-2 inline-block">Bônus Exclusivos</span>
              <h3 className="text-lg font-bold text-slate-800 mb-2">Hoje você leva de graça:</h3>
              <div className="space-y-2">
                <div className="flex items-center text-slate-700">
                  <Download className="w-5 h-5 mr-2 text-[#128C7E]" />
                  Checklist "WhatsApp Limpo em 10 Minutos"
                </div>
                <div className="flex items-center text-slate-700">
                  <Download className="w-5 h-5 mr-2 text-[#128C7E]" />
                  Guia Rápido "Celular Rápido de Novo"
                </div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* 7. WHO IS IT FOR (DARK) */}
      <Section theme="dark">
        <h2 className="text-3xl font-bold text-center mb-8">Esse material é para você que:</h2>
        <div className="grid md:grid-cols-2 gap-4 max-w-3xl mx-auto">
          {[
            "Está com WhatsApp travando",
            "Recebe aviso de memória cheia",
            "Tem iPhone ou Android lento",
            "Fica nervoso quando áudio não abre",
            "Não quer perder fotos importantes",
            "Não entende muito de tecnologia"
          ].map((item, i) => (
            <div key={i} className="bg-slate-800 p-4 rounded-lg flex items-center">
              <div className="w-6 h-6 rounded-full border-2 border-[#25D366] flex items-center justify-center mr-3">
                <div className="w-3 h-3 bg-[#25D366] rounded-full"></div>
              </div>
              <span className="text-lg">{item}</span>
            </div>
          ))}
        </div>
        <p className="text-center mt-8 text-xl font-bold text-[#25D366]">
          Se você se identificou com pelo menos 2 itens... isso é para você.
        </p>
      </Section>

      {/* 8. ANCHORING (LIGHT) */}
      <Section theme="light">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold mb-6">Quanto custa sua paz de espírito?</h2>
          <p className="text-lg text-gray-600 mb-8">
            Se você fosse levar seu celular em um técnico hoje, pagaria entre <span className="font-bold text-red-600">R$150 e R$250</span>.
            E ainda correria o risco dele ver suas conversas ou apagar seus dados.
          </p>

          <div className="bg-gray-100 p-6 rounded-lg mb-8 text-left space-y-3">
            <h3 className="font-bold text-gray-500 uppercase text-sm mb-4">Recapitulando o valor real:</h3>
            <div className="flex justify-between text-gray-500 decoration-slate-400">
              <span>Guia Completo</span>
              <span className="line-through">R$97</span>
            </div>
            <div className="flex justify-between text-gray-500 decoration-slate-400">
              <span>Aula Prática</span>
              <span className="line-through">R$67</span>
            </div>
            <div className="flex justify-between text-gray-500 decoration-slate-400">
              <span>Configurações Definitivas</span>
              <span className="line-through">R$47</span>
            </div>
            <div className="flex justify-between text-gray-500 decoration-slate-400">
              <span>Checklists Bônus</span>
              <span className="line-through">R$37</span>
            </div>
            <div className="border-t border-gray-300 pt-3">
              <div className="flex justify-between font-bold text-lg text-gray-400 mb-1">
                <span>Total:</span>
                <span className="line-through decoration-red-500">R$248,00</span>
              </div>
              <div className="flex justify-center font-bold text-2xl text-slate-800 items-center bg-green-100 p-2 rounded -mx-2">
                <span className="text-[#128C7E]">Baixe agora mesmo!</span>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* 9. OFFER (DARK) */}
      <Section theme="dark" id="offer" className="bg-gradient-to-b from-slate-900 to-slate-800">
        <div className="max-w-md mx-auto bg-white text-slate-900 rounded-2xl shadow-2xl overflow-hidden transform md:scale-110 border-4 border-[#25D366]">
          <div className="bg-[#25D366] p-4 text-center">
            <span className="text-white font-bold tracking-wider text-sm uppercase">Oferta por tempo limitado</span>
          </div>
          <div className="p-8 text-center">
            <p className="text-gray-500 mb-2">Hoje você não paga <span className="line-through">R$248</span></p>
            <p className="text-sm font-bold text-gray-600 uppercase mb-2">Acesso completo por apenas:</p>
            <div className="text-6xl font-extrabold text-slate-900 mb-2">
              <span className="text-2xl align-top font-medium text-gray-500">R$</span>47
            </div>
            <p className="text-green-600 font-bold mb-6">ou 5x de R$9,40</p>

            <Button fullWidth onClick={() => alert('Redirecionar para Checkout')} pulse>
              QUERO MEU WHATSAPP <br /> FUNCIONANDO AGORA
            </Button>

            <div className="mt-6 flex justify-center items-center space-x-4 text-xs text-gray-500">
              <span className="flex items-center"><Lock className="w-3 h-3 mr-1" /> Acesso Imediato</span>
              <span className="flex items-center"><ShieldCheck className="w-3 h-3 mr-1" /> Garantia de 7 Dias</span>
            </div>
            <div className="mt-3 text-xs text-gray-400">
              Funciona para Android e iPhone
            </div>
          </div>
        </div>
      </Section>

      {/* 10. REALITY CHECK (LIGHT) */}
      <Section theme="light">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-8">Conversa Séria</h2>
          <div className="space-y-6 text-lg text-gray-700">
            <p>Deixa eu te perguntar:</p>
            <p className="font-semibold text-red-600">Quantas vezes essa semana seu WhatsApp travou?</p>
            <p>Quantos minutos você perdeu esperando um vídeo carregar?</p>
            <p>Quanto estresse isso já te causou?</p>
            <p className="text-slate-900 font-bold text-xl pt-4">Você pode continuar sofrendo com isso.</p>
            <p className="text-xl">Ou resolver <span className="underline decoration-[#25D366] decoration-4">hoje mesmo</span>.</p>
          </div>
        </div>
      </Section>

      {/* 11. AUTHORITY (DARK) */}
      <Section theme="dark">
        <div className="text-center max-w-3xl mx-auto">
          <Settings className="w-16 h-16 text-[#25D366] mx-auto mb-6" />
          <h2 className="text-2xl font-bold mb-6">Quem criou esse método?</h2>
          <p className="text-gray-300 text-lg mb-6 leading-relaxed">
            Esse material foi desenvolvido por especialistas em <span className="text-white font-bold">organização digital simplificada</span>.
            Nosso foco é ajudar pessoas comuns, sem linguagem técnica e sem complicação.
          </p>
          <div className="bg-slate-800 p-4 rounded-lg inline-block mb-8">
            <p className="text-[#25D366] font-bold text-xl">Mais de 1.000 pessoas já aplicaram.</p>
            <p className="text-white">E resolveram.</p>
          </div>

          <div className="flex flex-col items-center">
            <p className="text-3xl font-bold text-white mb-4">Apenas R$47,00</p>
            <Button onClick={scrollToOffer} variant="primary">
              QUERO RESOLVER AGORA
            </Button>
          </div>
        </div>
      </Section>

      {/* 12. FAQ & FOOTER (LIGHT) */}
      <Section theme="light">
        <h2 className="text-3xl font-bold text-center mb-10">Perguntas Frequentes</h2>
        <div className="max-w-2xl mx-auto mb-16">
          <AccordionItem
            question="Funciona para iPhone?"
            answer="Sim! O método funciona perfeitamente para todos os modelos de iPhone."
          />
          <AccordionItem
            question="Funciona para Android (Samsung, Motorola, Xiaomi)?"
            answer="Sim! O passo a passo cobre todos os celulares Android."
          />
          <AccordionItem
            question="Vou perder minhas fotos?"
            answer="Não. O principal objetivo do guia é te ensinar a limpar o 'lixo' invisível sem perder suas fotos e vídeos importantes."
          />
          <AccordionItem
            question="Preciso instalar algum aplicativo?"
            answer="Não. Você não precisa baixar nada estranho. Vamos usar apenas as ferramentas que já existem no seu celular."
          />
          <AccordionItem
            question="E se eu não gostar?"
            answer="Você tem 7 dias de garantia incondicional. Se não resolver, devolvemos 100% do seu dinheiro."
          />
        </div>

        <footer className="border-t border-gray-200 pt-10 text-center text-sm text-gray-500">
          <div className="flex justify-center space-x-6 mb-6">
            <span className="flex items-center"><Download className="w-4 h-4 mr-1" /> Produto Digital</span>
            <span className="flex items-center"><Lock className="w-4 h-4 mr-1" /> Compra Segura</span>
            <span className="flex items-center"><CheckCircle2 className="w-4 h-4 mr-1" /> Entrega Imediata</span>
          </div>
          <p className="mb-2">Suporte: contato@whatsappdestravado.com.br</p>
          <p>© {new Date().getFullYear()} WhatsApp Parou de Travar. Todos os direitos reservados.</p>
          <p className="mt-4 text-xs text-gray-400">Este site não é afiliado ao Facebook ou WhatsApp Inc.</p>
        </footer>
      </Section>



    </div>
  );
}

export default App;