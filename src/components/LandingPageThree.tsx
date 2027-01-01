import { useState } from 'react';
import {
  CheckCircle2,
  Feather,
  Maximize2,
  MessageCircle,
  Ruler,
  ShieldCheck,
  Sparkles,
  Wind,
  X,
} from 'lucide-react';
import OrderFormTwo from './OrderFormTwo';

interface LandingPageThreeProps {
  onBack: () => void;
}

const KHIMAR_FOLDED = '/src/assets/images/khimar_floral_folded_1798432365673.jpg';
const KHIMAR_MODEL = '/src/assets/images/khimar_floral_model_1798432365604.jpg';
const KHIMAR_SLATE = '/src/assets/images/khimar_slate_feature_1798432367042.jpg';

const GALLERY_ITEMS = [
  {
    src: KHIMAR_FOLDED,
    alt: 'নামাজের খিমার - সামনে থেকে প্রদর্শনী',
    objectClass: 'object-center',
  },
  {
    src: KHIMAR_MODEL,
    alt: 'নামাজের খিমার - পরিহিত অবস্থায়',
    objectClass: 'object-top',
  },
  {
    src: KHIMAR_FOLDED,
    alt: 'নামাজের খিমার - ফ্লোরাল ডিজাইন ক্লোজআপ',
    objectClass: 'object-bottom',
  },
  {
    src: KHIMAR_MODEL,
    alt: 'নামাজের খিমার - সাইড ভিউ',
    objectClass: 'object-left',
  },
  {
    src: KHIMAR_FOLDED,
    alt: 'নামাজের খিমার - সম্পূর্ণ ফ্রি সাইজ লুক',
    objectClass: 'object-center',
  },
];

const FEATURE_LIST = [
  'খুব সহজে পরিধান করা যায় ও সময় বাঁচে',
  '১০০% আরামদায়ক ও নরম কাপড়',
  'নামাজে রুকু-সেজদায় কোনো অস্বস্তি নেই',
  'সব বয়সী ও সব উচ্চতার আপুদের জন্য মানানসই',
  'পবিত্র ও মার্জিত লুক নিশ্চিত করে',
  'ধোয়ার পর রঙ নষ্ট হয় না ও কুঁচকে যায় না',
  'হাতে পেয়ে দেখে টাকা পরিশোধের সুবিধা',
];

function OrangePillButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="font-headline bg-[#ff5a10] hover:bg-[#e64d09] active:scale-[0.98] text-white font-bold text-sm sm:text-[15px] px-8 py-2.5 rounded-none shadow-xs transition-all cursor-pointer whitespace-nowrap min-h-[42px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff5a10]"
    >
      অর্ডার করুন
    </button>
  );
}

export default function LandingPageThree({ onBack }: LandingPageThreeProps) {
  const [lightboxImg, setLightboxImg] = useState<string | null>(null);

  const scrollToOrderForm = () => {
    const el = document.getElementById('order-form-3');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-white text-[#1f2426] flex flex-col">
      {/* Section 1: Soft Blush-Beige Hero */}
      <section className="relative w-full bg-[#f4ece8] pt-6 sm:pt-9 pb-10 px-4 text-center">
        <button
          type="button"
          onClick={onBack}
          className="absolute left-4 top-3 text-xs text-[#666] hover:text-[#111] transition-colors cursor-pointer py-2 px-1"
          aria-label="Back to landing page list"
        >
          ←
        </button>

        <div className="max-w-[780px] mx-auto">
          <div className="max-w-[300px] sm:max-w-[340px] mx-auto border border-[#1f1f1f]/70 bg-white overflow-hidden shadow-sm">
            <img
              src={KHIMAR_FOLDED}
              alt="আবায়া-ই সাফিন - নামাজের ফ্লোরাল খিমার"
              referrerPolicy="no-referrer"
              className="w-full aspect-[4/3] object-cover object-bottom block"
            />
          </div>

          <div className="mt-5">
            <OrangePillButton onClick={scrollToOrderForm} />
          </div>

          <p className="mt-4 max-w-[660px] mx-auto text-[14.5px] sm:text-[17px] leading-[1.65] text-[#2b2624] font-medium">
            ‘আবায়া-ই সাফিন’ এই চূড়ান্ত নান্দনিক চাহিদার একটি বোরকা—বাংলাদেশে ভাইরাল
            এই ডিজাইন কিন্তু আমাদের হাতেই তৈরি। আমাদের আপুরা খুবই পছন্দ করেছেন এই
            বোরকাটি। আপনিও সংগ্রহ করে নিন এখনই!
          </p>
        </div>
      </section>

      {/* Section 2: White Gallery Strip */}
      <section className="w-full bg-white py-10 sm:py-12 px-4 text-center">
        <div className="max-w-[920px] mx-auto">
          <h1 className="text-[22px] sm:text-[28px] font-bold text-[#ff5a10] leading-snug">
            নামাজ এর খিমার (দুই আইটেম)
          </h1>
          <p className="mt-2 max-w-[680px] mx-auto text-[12.5px] sm:text-[14px] text-[#4a4a4a]">
            নামাজের খিমার নিয়ে চিন্তার দিন শেষ! নামাজ পড়তে আরাম হবে এবং ঠিকমতো হবে।
            নামাজের সময় মাথার কাপড় ঢোকানো যাবে।
          </p>

          <div className="mt-6 grid grid-cols-2 sm:grid-cols-5 gap-3 sm:gap-3.5 items-stretch">
            {GALLERY_ITEMS.map((item, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setLightboxImg(item.src)}
                aria-label={`${item.alt} বড় করে দেখুন`}
                className="group relative overflow-hidden rounded-[3px] border border-gray-200 bg-[#faf7f4] aspect-[3/4] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#ff5a10]"
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  referrerPolicy="no-referrer"
                  className={`w-full h-full object-cover ${item.objectClass} transition-transform duration-300 group-hover:scale-105`}
                />
                <span
                  aria-hidden="true"
                  className="absolute bottom-2 right-2 w-6 h-6 rounded-full bg-black/50 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <Maximize2 className="w-3 h-3" />
                </span>
              </button>
            ))}
          </div>

          <div className="mt-7">
            <OrangePillButton onClick={scrollToOrderForm} />
          </div>
        </div>
      </section>

      {/* Section 3: Coral-Orange Feature Highlight Band */}
      <section className="w-full bg-[#f2743c] text-white py-10 sm:py-14 px-4">
        <div className="max-w-[920px] mx-auto grid grid-cols-1 md:grid-cols-[0.95fr_1.05fr] gap-8 sm:gap-10 items-center">
          {/* Left Infographic Card */}
          <div className="bg-[#f6efe5] border border-[#1f1f1f]/75 rounded-[4px] p-3.5 sm:p-4 text-[#2b2624] shadow-md">
            <div className="text-center text-[11px] font-bold tracking-wide text-[#5a5047] pb-1">
              নামাজের খিমার
            </div>
            <div className="grid grid-cols-[1fr_1.45fr_1fr] gap-2 items-center">
              {/* Left 3 Callouts */}
              <div className="space-y-4 text-center text-[9.5px] sm:text-[10.5px] font-semibold leading-tight text-[#3a332d]">
                <div className="flex flex-col items-center gap-1">
                  <Feather className="w-4 h-4 text-[#5a5047]" strokeWidth={1.7} />
                  <span>১০০% নরম সুতি</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <Ruler className="w-4 h-4 text-[#5a5047]" strokeWidth={1.7} />
                  <span>ফ্রি সাইজ ফিট</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <Sparkles className="w-4 h-4 text-[#5a5047]" strokeWidth={1.7} />
                  <span>নিখুঁত ফিনিশিং</span>
                </div>
              </div>

              {/* Center Studio Khimar Photo */}
              <div className="rounded-[2px] overflow-hidden bg-[#f6efe5]">
                <img
                  src={KHIMAR_SLATE}
                  alt="ফ্রি সাইজ স্লেট রঙের লং নামাজের খিমার"
                  referrerPolicy="no-referrer"
                  className="w-full aspect-[3/4] object-cover object-top block"
                />
              </div>

              {/* Right 3 Callouts */}
              <div className="space-y-4 text-center text-[9.5px] sm:text-[10.5px] font-semibold leading-tight text-[#3a332d]">
                <div className="flex flex-col items-center gap-1">
                  <Wind className="w-4 h-4 text-[#5a5047]" strokeWidth={1.7} />
                  <span>বাতাস চলাচল করে</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <ShieldCheck className="w-4 h-4 text-[#5a5047]" strokeWidth={1.7} />
                  <span>টেকসই সেলাই</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <CheckCircle2 className="w-4 h-4 text-[#5a5047]" strokeWidth={1.7} />
                  <span>রঙ পাকা গ্যারান্টি</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Benefits List */}
          <div className="text-left">
            <h2 className="text-[20px] sm:text-[24px] font-bold leading-snug mb-4">
              কেন এই লং খিমারটি ব্যবহার করবেন?
            </h2>

            <ul className="space-y-2.5 text-[13.5px] sm:text-[15px] leading-snug text-white/95">
              {FEATURE_LIST.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="w-4 h-4 text-white shrink-0 mt-0.5"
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
              className="font-headline mt-6 border border-white/90 text-white hover:bg-white hover:text-[#ff5a10] font-bold text-xs sm:text-sm px-6 py-2 rounded-none transition-colors cursor-pointer min-h-[38px]"
            >
              অর্ডার করুন
            </button>
          </div>
        </div>
      </section>

      {/* Section 4: WhatsApp Direct Contact Box */}
      <section className="w-full bg-white py-9 sm:py-11 px-4">
        <div className="max-w-[860px] mx-auto border border-gray-200 rounded-[8px] px-5 py-7 text-center shadow-[0_1px_6px_rgba(0,0,0,0.03)]">
          <h2 className="text-[19px] sm:text-[22px] font-bold text-[#ff5a10] mb-4">
            প্রয়োজনে হোয়াটসঅ্যাপ করুন:
          </h2>
          <a
            href="https://wa.me/8801700000000"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-[#ff5a10] hover:bg-[#e64d09] text-white font-bold text-sm px-7 py-2.5 rounded-none shadow-xs transition-colors min-h-[42px]"
          >
            <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>মেসেজ করুন</span>
          </a>
        </div>
      </section>

      {/* Section 5: Orange Checkout Band with Exact Form 2 */}
      <OrderFormTwo
        productName="নামাজের খিমার"
        productPrice={1090}
        productImage={KHIMAR_FOLDED}
      />

      {/* Lightbox Modal for Gallery Zoom */}
      {lightboxImg && (
        <div
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxImg(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxImg(null)}
            aria-label="Close image preview"
            className="absolute top-4 right-4 w-9 h-9 rounded-none bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          <img
            src={lightboxImg}
            alt="নামাজের খিমার বড় ছবি"
            referrerPolicy="no-referrer"
            onClick={(e) => e.stopPropagation()}
            className="max-h-[85vh] max-w-[90vw] rounded-md object-contain shadow-2xl"
          />
        </div>
      )}
    </div>
  );
}
