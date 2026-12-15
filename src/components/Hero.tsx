import { ArrowDown, Heart, PawPrint, Sparkles } from 'lucide-react';
import { HERO_IMAGE } from '../data/pets';
import { ResilientImage } from './ResilientImage';

interface HeroProps {
  onOpenAdopt: () => void;
}

export function Hero({ onOpenAdopt }: HeroProps) {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#F4F5EE] border-b border-[#E4E7DD]"
    >
      <div aria-hidden="true" className="absolute -top-28 -left-24 w-80 h-80 rounded-full bg-[#DDE8D7]/70 blur-3xl" />
      <div aria-hidden="true" className="absolute -bottom-36 right-[22%] w-96 h-96 rounded-full bg-[#E8E1D1]/70 blur-3xl" />

      <div className="relative max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-12 py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-5 flex flex-col items-start">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#D5DFD0] bg-white/75 px-3.5 py-2 text-[12px] sm:text-[13px] font-semibold text-[#376448] shadow-sm">
              <Sparkles className="w-4 h-4" aria-hidden="true" />
              <span>Притулок «Теплий Дім» · Київ</span>
            </div>

            <h1
              className="mt-6 font-serif text-[#1F2B22] font-semibold tracking-tight leading-[1.06] text-balance"
              style={{ fontSize: 'clamp(2.6rem, 5.3vw, 4.6rem)' }}
            >
              Друг, якого ви <span className="text-[#477B57] italic">чекали.</span>
            </h1>

            <p className="mt-6 text-[16px] sm:text-[18px] leading-[1.75] text-[#536052] max-w-[44ch]">
              Тут живуть собаки й коти, яким потрібна родина. Познайомтеся з ними — можливо, ваша історія почнеться саме сьогодні.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#catalog"
                className="group inline-flex items-center justify-center gap-3 px-6 py-3.5 min-h-[50px] text-[15px] font-semibold text-white bg-[#376448] hover:bg-[#294E37] rounded-full shadow-lg shadow-[#376448]/15 transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#376448]"
              >
                <span>Знайти свого друга</span>
                <ArrowDown className="w-4 h-4 transition-transform group-hover:translate-y-0.5" />
              </a>

              <button
                type="button"
                onClick={onOpenAdopt}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[50px] text-[15px] font-semibold text-[#304B35] hover:bg-white/70 rounded-full transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#376448]"
              >
                <Heart className="w-4 h-4" />
                <span>Як допомогти?</span>
              </button>
            </div>

            <div className="mt-10 flex items-center gap-4 sm:gap-6">
              <div className="flex -space-x-3" aria-hidden="true">
                <div className="w-10 h-10 rounded-full border-2 border-[#F4F5EE] bg-[#D6E2D0] flex items-center justify-center text-[#376448]"><PawPrint className="w-4 h-4" /></div>
                <div className="w-10 h-10 rounded-full border-2 border-[#F4F5EE] bg-[#E9DCC8] flex items-center justify-center text-[#805F3F]"><Heart className="w-4 h-4" /></div>
                <div className="w-10 h-10 rounded-full border-2 border-[#F4F5EE] bg-[#D9E5E7] flex items-center justify-center text-[#42666C]"><PawPrint className="w-4 h-4" /></div>
              </div>
              <div>
                <p className="text-[14px] font-bold text-[#304B35]">340+ щасливих історій</p>
                <p className="mt-0.5 text-[12px] sm:text-[13px] text-[#687465]">І ще багато друзів чекають</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="relative mx-auto max-w-[650px]">
              <div className="absolute -inset-3 sm:-inset-4 rounded-[2rem] border border-[#D9E2D3] rotate-2" aria-hidden="true" />
              <div className="relative h-[340px] sm:h-[440px] lg:h-[520px] rounded-[1.75rem] sm:rounded-[2rem] overflow-hidden bg-[#E7E8DD] shadow-2xl shadow-[#354A35]/15">
                <ResilientImage
                  src={HERO_IMAGE}
                  alt="Пес і кіт відпочивають поруч у затишній світлій кімнаті"
                  fallbackLabel="Друзі з притулку «Теплий Дім»"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#17251B]/45 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-5 left-5 right-5 sm:bottom-7 sm:left-7 sm:right-7 flex items-end justify-between gap-4 text-white">
                  <div>
                    <p className="text-[11px] sm:text-xs uppercase tracking-[0.18em] font-semibold text-white/80">Знайомство починається тут</p>
                    <p className="mt-1.5 font-serif text-2xl sm:text-3xl font-semibold">Відкрийте серце</p>
                  </div>
                  <span className="hidden sm:flex w-12 h-12 rounded-full bg-white/20 backdrop-blur-md border border-white/30 items-center justify-center">
                    <Heart className="w-5 h-5" />
                  </span>
                </div>
              </div>

              <div className="absolute -bottom-5 left-4 sm:left-8 rounded-2xl bg-white p-3.5 sm:p-4 shadow-xl shadow-[#273A2A]/10 border border-[#E9EAE2] flex items-center gap-3 max-w-[245px]">
                <div className="w-11 h-11 rounded-xl bg-[#E8F0E4] flex items-center justify-center text-[#376448] shrink-0">
                  <Heart className="w-5 h-5 fill-current" />
                </div>
                <div>
                  <p className="text-[13px] font-bold text-[#293A2C]">Дім змінює все</p>
                  <p className="text-[12px] text-[#758071] mt-0.5">Подаруйте шанс на любов</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
