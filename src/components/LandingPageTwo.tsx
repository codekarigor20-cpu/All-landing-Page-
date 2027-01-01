import { useState, useEffect } from 'react';
import {
  CheckCircle2,
  Clock,
  Maximize2,
  Pause,
  Play,
  Settings,
  Share2,
  ThumbsUp,
  Volume2,
} from 'lucide-react';
import OrderFormThree from './OrderFormThree';

interface LandingPageTwoProps {
  onBack: () => void;
}

const FARMER_VIDEO_IMAGE = '/src/assets/images/red_rice_farmer_drying_1798431787729.jpg';
const RED_RICE_PRODUCT_IMAGE = '/src/assets/images/red_rice_product_bowl_1798431789018.jpg';

const BENEFITS_LEFT = [
  'শরীরের অতিরিক্ত ওজন হ্রাস',
  'ডায়াবেটিস নিয়ন্ত্রণে কার্যকরী ভূমিকা রাখে',
  'হৃদরোগের ঝুঁকি কমাতে ভূমিকা রাখে',
  'শরীরের ইম্যুনিটি শক্তিশালী করে',
  'হজমশক্তি বাড়ায় ও কোষ্ঠকাঠিন্য দূর করে',
];

const BENEFITS_RIGHT = [
  'শরীরের অতিরিক্ত ওজন হ্রাস',
  'ডায়াবেটিস নিয়ন্ত্রণে কার্যকরী ভূমিকা রাখে',
  'হৃদরোগের ঝুঁকি কমাতে ভূমিকা রাখে',
  'শরীরের ইম্যুনিটি শক্তিশালী করে',
  'ম্যাগনেসিয়াম ও ফাইবারের উৎকৃষ্ট উৎস',
];

const WHY_BUY_POINTS = [
  'আমরা কৃষকের মাঠ থেকে ও হাট বাজার থেকে সরাসরি সংগ্রহ করে থাকি।',
  'ন্যায্য মূল্যে বিক্রি করি।',
  'সিদ্ধ করার পর কাঠের খোলায় রোদে শুকিয়ে থাকি।',
  'এর পর মেশিনে আমরা আমাদের চোখের সামনেই চাল তৈরি করি।',
  'কিন্তু আমরা কোনো পলিথিন বা কেমিক্যাল ব্যবহার করি না, ফলে আমাদের চালের পুষ্টিগুণ নষ্ট হয় না।',
];

function RedOrderButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="font-headline bg-[#e60012] hover:bg-[#c80010] active:scale-[0.98] text-white font-bold text-sm sm:text-base px-8 py-2.5 rounded-none shadow-xs transition-all cursor-pointer whitespace-nowrap min-h-[42px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#007a00]"
    >
      অর্ডার করতে চাই
    </button>
  );
}

export default function LandingPageTwo({ onBack }: LandingPageTwoProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [selectedRice, setSelectedRice] = useState<'aman' | 'aush'>('aman');
  const [videoImgError, setVideoImgError] = useState(false);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setIsPlaying(false);
          return 0;
        }
        return prev + 1;
      });
    }, 300);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const scrollToOrderForm = () => {
    const el = document.getElementById('order-form-2');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const elapsedSeconds = Math.floor((progress / 100) * 116);
  const mins = Math.floor(elapsedSeconds / 60);
  const secs = String(elapsedSeconds % 60).padStart(2, '0');

  return (
    <div className="min-h-screen bg-white text-[#1f2426] flex flex-col">
      {/* Top Hero Band with subtle sage tint and curved white bottom wave */}
      <section className="relative w-full bg-gradient-to-b from-[#eff3ef] to-[#e9eee9] pt-8 sm:pt-11 pb-16 sm:pb-20 px-4">
        <button
          type="button"
          onClick={onBack}
          className="absolute left-4 top-3 text-xs text-[#666] hover:text-[#111] transition-colors cursor-pointer py-2 px-1"
          aria-label="Back to landing page list"
        >
          ←
        </button>

        <div className="max-w-[820px] mx-auto text-center">
          <h1 className="text-[24px] sm:text-[34px] md:text-[38px] font-bold text-[#0c6b0c] leading-[1.4] tracking-tight text-balance">
            ওজন হ্রাসে, ডায়াবেটিস নিয়ন্ত্রণে, হৃদরোগের ঝুঁকি কমাতে, শরীরের
            ইম্যুনিটি এবং এনার্জি সাপোর্টের জন্য{' '}
            <span className="relative inline-block px-2.5 py-0.5 text-[#c80010] whitespace-nowrap">
              <span className="relative z-10">লাল চাল</span>
              <svg
                viewBox="0 0 140 58"
                fill="none"
                aria-hidden="true"
                className="pointer-events-none absolute -inset-x-2 -inset-y-1.5 w-[calc(100%+16px)] h-[calc(100%+12px)]"
              >
                <ellipse
                  cx="70"
                  cy="29"
                  rx="64"
                  ry="23"
                  stroke="#dc2626"
                  strokeWidth="3.2"
                  transform="rotate(-2 70 29)"
                />
              </svg>
            </span>{' '}
            হোক আপনার আমার নিত্য দিনের খাবার
          </h1>

          <p className="mt-4 max-w-[650px] mx-auto text-[12.5px] sm:text-[14px] leading-[1.7] text-[#3a413b]">
            কিশোরগঞ্জের হাওর অঞ্চল থেকে সংগ্রহ করা এই ধান সম্পূর্ণ কেমিক্যাল, রং ও
            ক্লোরিন মুক্ত। মূল গ্রামীণ পদ্ধতিতে ভাপ দিয়ে নিয়ে লাল চাল তৈরি করা হয়।
            ধানের খোসা ছাড়ানো হয় আমাদের নিজস্ব ছাঁটাই মিলে। এটি আপনার পরিবারের
            জন্য খুবই স্বাস্থ্যকর ও পুষ্টিকর।
          </p>

          {/* YouTube-style Video Preview Block */}
          <div className="mt-6 max-w-[660px] mx-auto rounded-[2px] overflow-hidden shadow-[0_6px_22px_rgba(0,0,0,0.16)] bg-black relative aspect-[16/9]">
            {!videoImgError ? (
              <img
                src={FARMER_VIDEO_IMAGE}
                alt="কৃষকের রোদে লাল ধানের চাল শুকানোর দৃশ্য"
                referrerPolicy="no-referrer"
                onError={() => setVideoImgError(true)}
                className={`w-full h-full object-cover transition-transform duration-500 ${
                  isPlaying ? 'scale-[1.03]' : 'scale-100'
                }`}
              />
            ) : (
              <div className="w-full h-full bg-[#364236] flex items-center justify-center text-white/80 text-sm">
                কৃষকের মাঠে লাল চাল তৈরির প্রক্রিয়া
              </div>
            )}

            {/* Top Player Bar */}
            <div className="absolute inset-x-0 top-0 bg-gradient-to-b from-black/70 to-transparent px-3.5 py-2.5 flex items-center justify-between text-white text-xs">
              <div className="flex items-center gap-2 min-w-0">
                <span className="w-6 h-6 rounded-full bg-[#4f46e5] text-white text-[10px] font-bold flex items-center justify-center shrink-0">
                  R
                </span>
                <span className="truncate font-medium">January 22, 2024</span>
              </div>
              <div className="flex items-center gap-3 shrink-0 text-[11px] opacity-90">
                <span className="inline-flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">Watch later</span>
                </span>
                <span className="inline-flex items-center gap-1">
                  <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">Share</span>
                </span>
              </div>
            </div>

            {/* Center Play Button Hit Target */}
            <button
              type="button"
              onClick={() => setIsPlaying((prev) => !prev)}
              aria-label={isPlaying ? 'Pause video preview' : 'Play video preview'}
              className="absolute inset-0 flex items-center justify-center cursor-pointer group focus-visible:outline-none"
            >
              {!isPlaying && (
                <span className="w-14 h-10 bg-black/75 group-hover:bg-[#dc2626] rounded-lg flex items-center justify-center transition-colors shadow-lg">
                  <Play className="w-6 h-6 text-white fill-white ml-0.5" aria-hidden="true" />
                </span>
              )}
            </button>

            {/* Bottom Player Controls */}
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent pt-4 pb-2 px-3">
              <div className="w-full h-[3px] bg-white/30 mb-2 overflow-hidden">
                <div
                  className="h-full bg-[#dc2626] transition-[width] duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="flex items-center justify-between text-white text-[11px]">
                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setIsPlaying((prev) => !prev)}
                    aria-label={isPlaying ? 'Pause' : 'Play'}
                    className="cursor-pointer hover:text-[#ffc400] transition-colors"
                  >
                    {isPlaying ? (
                      <Pause className="w-3.5 h-3.5 fill-white" aria-hidden="true" />
                    ) : (
                      <Play className="w-3.5 h-3.5 fill-white" aria-hidden="true" />
                    )}
                  </button>
                  <Volume2 className="w-3.5 h-3.5 opacity-90" aria-hidden="true" />
                  <span className="tabular-nums opacity-95">
                    {mins}:{secs} / 1:56
                  </span>
                </div>
                <div className="flex items-center gap-2.5 opacity-90">
                  <Settings className="w-3.5 h-3.5" aria-hidden="true" />
                  <span className="font-bold tracking-tight text-[11px]">YouTube</span>
                  <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                </div>
              </div>
            </div>
          </div>

          <div className="mt-5">
            <RedOrderButton onClick={scrollToOrderForm} />
          </div>
        </div>

        {/* Organic White Wave Divider */}
        <svg
          viewBox="0 0 1440 70"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="absolute bottom-0 inset-x-0 w-full h-10 sm:h-14 block"
        >
          <path
            d="M0,28 C260,68 480,-10 760,32 C1040,74 1260,8 1440,34 L1440,70 L0,70 Z"
            fill="#ffffff"
          />
        </svg>
      </section>

      <main className="flex-1 w-full bg-white">
        {/* Section 2: Benefits Banner + 2-Column Checklist */}
        <section className="max-w-[820px] mx-auto px-4 pt-6 sm:pt-8 pb-8">
          <div className="w-full bg-[#007a00] text-white text-center py-2.5 sm:py-3 px-4 rounded-[2px]">
            <h2 className="text-xl sm:text-[26px] font-bold tracking-tight">
              লাল চালের উপকারিতা
            </h2>
          </div>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-x-10">
            <ul className="divide-y divide-gray-200 border-b border-gray-200 md:border-b-0">
              {BENEFITS_LEFT.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 py-2.5 text-[13.5px] sm:text-[14.5px] font-medium text-[#22282a]"
                >
                  <CheckCircle2
                    className="w-4 h-4 text-[#c80010] shrink-0 mt-0.5 fill-[#c80010]/10"
                    strokeWidth={2.2}
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <ul className="divide-y divide-gray-200">
              {BENEFITS_RIGHT.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 py-2.5 text-[13.5px] sm:text-[14.5px] font-medium text-[#22282a]"
                >
                  <CheckCircle2
                    className="w-4 h-4 text-[#c80010] shrink-0 mt-0.5 fill-[#c80010]/10"
                    strokeWidth={2.2}
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Section 3: Aman / Aush Dual Green Bars + Copy + Red CTA */}
        <section className="max-w-[820px] mx-auto px-4 pt-4 pb-10 text-center">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <button
              type="button"
              onClick={() => setSelectedRice('aman')}
              className={`w-full py-2.5 px-4 rounded-none font-bold text-base sm:text-[19px] transition-colors cursor-pointer ${
                selectedRice === 'aman'
                  ? 'bg-[#007a00] text-white'
                  : 'bg-[#0a6b0a] text-white/90 hover:bg-[#007a00]'
              }`}
            >
              আমন ধানের লাল চাল
            </button>
            <button
              type="button"
              onClick={() => setSelectedRice('aush')}
              className={`w-full py-2.5 px-4 rounded-none font-bold text-base sm:text-[19px] transition-colors cursor-pointer ${
                selectedRice === 'aush'
                  ? 'bg-[#007a00] text-white'
                  : 'bg-[#0a6b0a] text-white/90 hover:bg-[#007a00]'
              }`}
            >
              আউশ ধানের লাল চাল
            </button>
          </div>

          <p className="mt-6 max-w-[740px] mx-auto text-[14px] sm:text-[16px] leading-[1.75] text-[#22282a]">
            আমরা সাধারণত ভাত খাই। ভাতই আমাদের প্রধান খাদ্য। তাই আমরা বাঙালিরা ভাতেই
            অভ্যস্ত, একথা মোটেও মিথ্যা নয়। আর ভাত যেহেতু খেতেই হবে, তাহলে কেননা
            আমরা লাল চালের ভাতই খাই! কারণ লাল চালের ভাতে সাদা চালের ভাতের তুলনায়
            অনেক বেশি পুষ্টি উপাদান রয়েছে। যেমনঃ- আয়রন, ক্যালসিয়াম, ভিটামিন,
            অ্যান্টিঅক্সিডেন্ট ও ম্যাগনেসিয়াম এর মতো নানান পুষ্টি উপাদান। যা আমাদের
            মানবদেহের জন্য খুবই উপকারী।
          </p>

          <div className="mt-6">
            <RedOrderButton onClick={scrollToOrderForm} />
          </div>
        </section>

        {/* Section 4: Why Buy From Us */}
        <section className="max-w-[820px] mx-auto px-4 pt-2 pb-10">
          <div className="w-full bg-[#007a00] text-white text-center py-2.5 sm:py-3 px-4 rounded-[2px]">
            <h2 className="text-xl sm:text-[26px] font-bold tracking-tight">
              আমাদের থেকে কেন লাল চাল নিবেন
            </h2>
          </div>

          <ul className="mt-5 max-w-[700px] mx-auto divide-y divide-gray-200">
            {WHY_BUY_POINTS.map((point, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 py-3 text-[13.5px] sm:text-[15px] text-[#22282a]"
              >
                <ThumbsUp
                  className="w-4 h-4 text-[#dc2626] shrink-0 mt-1"
                  strokeWidth={2}
                  aria-hidden="true"
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Section 5: Order Form 3 (from codekarigor20-cpu/Order-form.oi) */}
        <OrderFormThree
          productName={
            selectedRice === 'aman' ? 'আমন ধানের লাল চাল' : 'আউশ ধানের লাল চাল'
          }
          productPrice={150}
          productImage={RED_RICE_PRODUCT_IMAGE}
        />
      </main>
    </div>
  );
}
