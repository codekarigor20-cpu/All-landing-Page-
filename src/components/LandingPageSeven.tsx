import { AlertCircle, CheckCircle2, Phone } from 'lucide-react';
import OrderFormThree from './OrderFormThree';

interface LandingPageSevenProps {
  onBack: () => void;
}

const BEETROOT_HERO = '/src/assets/images/beetroot_jar_podium_1798435084139.jpg';
const BEETROOT_JARS = '/src/assets/images/beetroot_benefits_jars_1798435084964.jpg';

const BENEFITS = [
  'ফ্যাটি লিভার ভালো করে।',
  'উচ্চ রক্তচাপ এবং রক্তে শর্করার মাত্রা নিয়ন্ত্রণ',
  'স্মৃতি শক্তি বাড়াতে সাহায্য করে',
  'উচ্চ রক্তচাপ নিয়ন্ত্রণে রাখে',
  'হৃদরোগের সমস্যা কমায়',
  'ডায়াবেটিস নিয়ন্ত্রণে রাখে',
  'কিডনি ও লিভার ভালো রাখে',
  'রোগ প্রতিরোধ ক্ষমতা বৃদ্ধি করে',
];

const OUR_BEETROOT = [
  'কাঁচা বিটরুট এর রস থেকে পাউডার করা হয়েছে।',
  'প্রাকৃতিক গাঢ় লাল রঙ ও মিষ্টি-মাটির স্বাদ',
  'তাজা বিটরুটের মতো প্রাকৃতিক ঘ্রাণ',
  'সঠিকভাবে প্যাকেজিংয়ের ফলে দীর্ঘস্থায়ী',
];

const MARKET_BEETROOT = [
  'কৃত্রিম রঙ বা প্রিজারভেটিভ মেশানো হয়',
  'কৃত্রিম রঙের কারণে অস্বাভাবিক উজ্জ্বল',
  'অনেক সময় কৃত্রিম ফ্লেভার থাকে',
  'অনেক সময় আর্দ্রতা ধরে রাখে, দ্রুত নষ্ট হয়',
];

export default function LandingPageSeven({ onBack }: LandingPageSevenProps) {
  const scrollToOrderForm = () => {
    const el = document.getElementById('order-form-7');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-white text-[#1f2426] flex flex-col">
      {/* Top White Bar matching Screenshot 3 */}
      <header className="w-full bg-white border-b border-gray-100 py-3 px-4 sm:px-8">
        <div className="max-w-[1060px] mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onBack}
              className="text-xs text-[#666] hover:text-[#111] transition-colors cursor-pointer py-1 px-1"
              aria-label="Back to landing page list"
            >
              ←
            </button>
            <div className="flex flex-col leading-none">
              <span className="text-[11px] font-extrabold tracking-wide text-[#5b1126]">
                CDB FOOD
              </span>
            </div>
          </div>

          <a
            href="tel:01700000000"
            className="bg-[#5b1126] hover:bg-[#460d1e] text-white text-xs font-bold px-5 py-2 rounded-none transition-colors whitespace-nowrap"
          >
            Contact us
          </a>
        </div>
      </header>

      {/* Deep Maroon Hero Split Banner */}
      <section className="relative w-full bg-[#5b1126] text-white py-10 sm:py-16 px-4 sm:px-8 overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_75%_50%,rgba(168,38,74,0.38),transparent_60%)]"
        />
        <div className="relative z-10 max-w-[1000px] mx-auto grid grid-cols-1 md:grid-cols-[1.08fr_0.92fr] gap-8 items-center">
          <div className="text-center md:text-left">
            <h1 className="text-[30px] sm:text-[42px] md:text-[46px] font-bold leading-[1.22] text-[#ffd000] text-balance">
              ওষুধ ছাড়া উচ্চ রক্তচাপ নিয়ন্ত্রণের গ্যারান্টি
            </h1>
            <p className="mt-4 max-w-[460px] mx-auto md:mx-0 text-[13.5px] sm:text-[15.5px] leading-[1.7] text-white/95">
              বিটরুটে পর্যাপ্ত পরিমাণে ভিটামিন এ, ভিটামিন কে, আয়রন, পটাশিয়াম,
              ম্যাগনেশিয়াম, ক্যালসিয়াম, কপার এবং অন্যান্য প্রয়োজনীয় পুষ্টি উপাদান
              পাওয়া যায়।
            </p>
            <button
              type="button"
              onClick={scrollToOrderForm}
              className="font-headline mt-6 bg-[#e11d2e] hover:bg-[#c81827] border-2 border-white/90 text-white font-bold text-sm sm:text-base px-8 py-2.5 rounded-none shadow-md transition-all cursor-pointer min-h-[42px] whitespace-nowrap"
            >
              অর্ডার করুন
            </button>
          </div>

          <div className="flex justify-center">
            <div className="w-full max-w-[360px] rounded-2xl overflow-hidden shadow-[0_14px_38px_rgba(0,0,0,0.35)] bg-[#5b1126]">
              <img
                src={BEETROOT_HERO}
                alt="বিটরুট পাউডার জার গোল্ডেন পডিয়ামে"
                referrerPolicy="no-referrer"
                className="w-full aspect-square object-cover block"
              />
            </div>
          </div>
        </div>
      </section>

      <main className="flex-1 w-full bg-white">
        {/* Section 2: White Benefits Split Section */}
        <section className="max-w-[920px] mx-auto px-4 py-12 sm:py-16">
          <div className="text-center mb-9">
            <h2 className="text-2xl sm:text-[32px] font-bold text-[#5b1126]">
              বিটরুটের উপকারিতা
            </h2>
            <p className="mt-1.5 text-sm sm:text-base text-[#3b3335]">
              বিটরুট জুস নিয়মিত খেলে আমরা যে সব রোগ থেকে মুক্তি পাবো:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="rounded-2xl overflow-hidden border-2 border-[#2a4a2d]/20 shadow-md bg-[#f8f9f5] relative">
              <div className="bg-gradient-to-b from-white/95 to-transparent px-4 py-2 text-center">
                <p className="text-xs sm:text-sm font-bold text-[#1f5c2e]">
                  ত্বকে উজ্জ্বলতা, শরীরে শক্তি যোগায়
                </p>
              </div>
              <img
                src={BEETROOT_JARS}
                alt="বিটরুট পাউডার তিনটি বয়াম"
                referrerPolicy="no-referrer"
                className="w-full aspect-[4/3] object-cover block"
              />
            </div>

            <div>
              <ul className="space-y-2.5 text-[14.5px] sm:text-[16px] text-[#3a252b] font-medium">
                {BENEFITS.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="w-4 h-4 text-[#5b1126] shrink-0 mt-1"
                      strokeWidth={2.2}
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={scrollToOrderForm}
                className="font-headline mt-6 w-full sm:w-auto sm:min-w-[200px] bg-[#e11d2e] hover:bg-[#c81827] border border-[#1a1a1a] text-white font-bold text-sm px-8 py-2.5 rounded-none shadow-xs transition-all cursor-pointer min-h-[42px]"
              >
                অর্ডার করুন
              </button>
            </div>
          </div>
        </section>

        {/* Section 3: Deep Maroon Comparison (আমরা VS অন্যরা) */}
        <section className="w-full bg-[#5b1126] text-white py-12 sm:py-16 px-4">
          <div className="max-w-[920px] mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-2xl sm:text-[30px] font-bold text-[#ffd000]">
                আমরা VS অন্যরা
              </h2>
              <p className="mt-1.5 text-sm sm:text-base text-white/90">
                চলুন জেনে নেওয়া যাক বাজারের বিটরুট আর আমাদের বিটরুটের মধ্যেকার পার্থক্য
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-12 items-stretch">
              <div className="border-2 border-[#ffd000] rounded-[4px] p-5 sm:p-6 bg-[#4b0e20]">
                <h3 className="text-center text-lg sm:text-xl font-bold text-[#ffd000] pb-2 mb-4 border-b border-white/15">
                  আমাদের বিটরুট
                </h3>
                <ul className="space-y-2.5 text-[13.5px] sm:text-[14.5px] text-white/95">
                  {OUR_BEETROOT.map((line, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="w-4 h-4 text-[#ffd000] shrink-0 mt-0.5"
                        strokeWidth={2.2}
                        aria-hidden="true"
                      />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-2 border-[#ffd000] rounded-[4px] p-5 sm:p-6 bg-[#4b0e20]">
                <h3 className="text-center text-lg sm:text-xl font-bold text-[#ffd000] pb-2 mb-4 border-b border-white/15">
                  বাজারের অন্যান্য বিটরুট
                </h3>
                <ul className="space-y-2.5 text-[13.5px] sm:text-[14.5px] text-white/95">
                  {MARKET_BEETROOT.map((line, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <AlertCircle
                        className="w-4 h-4 text-[#ffd000] shrink-0 mt-0.5"
                        strokeWidth={2.2}
                        aria-hidden="true"
                      />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Section 4: Floating Callout Banner */}
        <section className="max-w-[920px] mx-auto px-4 py-12">
          <div className="bg-[#5b1126] border-2 border-[#ffd000] rounded-[6px] py-8 px-5 text-center text-white shadow-md">
            <h2 className="text-xl sm:text-[26px] font-bold mb-4">
              ফোনে অর্ডার করুন অথবা প্রয়োজনে কল করুন
            </h2>
            <a
              href="tel:01700000000"
              className="inline-flex items-center justify-center gap-2 bg-white hover:bg-gray-100 text-[#5b1126] font-bold text-sm px-8 py-2.5 rounded-none transition-colors min-h-[40px]"
            >
              <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>ফোন করুন</span>
            </a>
          </div>
        </section>

        {/* Section 5: Form 3 (Maroon harmonized matching Screenshot 3) */}
        <OrderFormThree
          productName="বিটরুট পাউডার"
          productPrice={500}
          productImage={BEETROOT_HERO}
          variant="maroon"
          sectionId="order-form-7"
          showHeader={true}
          headerTitle="অর্ডার করতে নিচের ফর্মটি পূরণ করুন"
        />
      </main>

      <footer className="w-full bg-black text-gray-300 py-4 px-6 text-[11.5px]">
        <div className="max-w-[1060px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <p>Copyright by © 2026 CDB FOOD</p>
          <p className="text-gray-400">সর্বস্বত্ব সংরক্ষিত</p>
        </div>
      </footer>
    </div>
  );
}
