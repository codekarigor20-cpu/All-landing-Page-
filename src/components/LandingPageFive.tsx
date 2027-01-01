import { useState } from 'react';
import { Check, CheckCircle2, Play, ShieldCheck, ShoppingBag } from 'lucide-react';
import OrderFormOne from './OrderFormOne';

interface LandingPageFiveProps {
  onBack: () => void;
}

const SPRAY_PRODUCT_IMAGE =
  '/src/assets/images/vitality_spray_product_1798435082688.jpg';

const REVIEWS = [
  {
    sender: 'রিফাত হোসেন',
    time: '১০:২২ PM',
    messages: [
      { from: 'customer', text: 'ভাই প্রোডাক্টটা হাতে পেয়েছি, প্যাকেজিং খুব সুন্দর ছিল।' },
      { from: 'shop', text: 'ধন্যবাদ ভাই, ব্যবহার করে জানাবেন কেমন লাগলো।' },
      { from: 'customer', text: 'আলহামদুলিল্লাহ বেশ ভালো কাজ করেছে, ১০০% অরিজিনাল।' },
    ],
  },
  {
    sender: 'মাহমুদুল হাসান',
    time: '০৯:১৫ PM',
    messages: [
      { from: 'customer', text: 'একটি অর্ডার করতে চাই, ঢাকার বাইরে কতদিনে পাবো?' },
      { from: 'shop', text: 'ইনশাআল্লাহ ২-৩ দিনের মধ্যে গোপনীয় প্যাকেজিংয়ে পেয়ে যাবেন।' },
      { from: 'customer', text: 'পেয়ে গেছি ভাই, ধন্যবাদ। মান খুবই ভালো!' },
    ],
  },
  {
    sender: 'তানভীর আহমেদ',
    time: '০৮:৪৮ PM',
    messages: [
      { from: 'customer', text: 'আগের বার নিয়েছিলাম, এবার আরও ২টা অর্ডার করবো।' },
      { from: 'shop', text: 'অবশ্যই ভাই, আপনার ঠিকানা ও ফোন নাম্বার দিন।' },
      { from: 'customer', text: 'ঠিক আছে, ফর্ম পূরণ করে দিয়েছি।' },
    ],
  },
];

const BENEFITS = [
  '১০০% অরিজিনাল ও মানসম্মত আমদানিকৃত ফর্মুলা।',
  'কোনো ধরনের ক্ষতিকর পার্শ্বপ্রতিক্রিয়া নেই, সম্পূর্ণ নিরাপদ।',
  'ব্যবহার করা অত্যন্ত সহজ ও দ্রুত কার্যকর।',
  'দীর্ঘস্থায়ী প্রশান্তি ও আত্মবিশ্বাস বাড়াতে সহায়ক।',
  'বয়সজনিত ক্লান্তি ও দুর্বলতা দূর করে সতেজতা ফিরিয়ে আনে।',
  'গোপনীয় ও সুরক্ষিত প্যাকেজিংয়ে সারা বাংলাদেশে ক্যাশ অন ডেলিভারি।',
];

function CoralButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="font-headline bg-[#f15a4a] hover:bg-[#dc4838] active:scale-[0.98] text-white font-bold text-sm sm:text-[15px] px-7 py-2.5 rounded-none shadow-sm inline-flex items-center justify-center gap-2 transition-all cursor-pointer min-h-[42px] whitespace-nowrap"
    >
      <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
      <span>অর্ডার করতে চাই</span>
    </button>
  );
}

export default function LandingPageFive({ onBack }: LandingPageFiveProps) {
  const [videoOpen, setVideoOpen] = useState(false);

  const scrollToOrderForm = () => {
    const el = document.getElementById('order-form-5');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-white text-[#1f2426] flex flex-col">
      {/* Dark Moody Hero Header */}
      <section className="relative w-full bg-gradient-to-b from-[#2f2c2a] via-[#3a3633] to-[#23201e] text-white py-14 sm:py-20 px-4 text-center overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(241,90,74,0.12),transparent_65%)]"
        />
        <button
          type="button"
          onClick={onBack}
          className="absolute left-4 top-3 z-20 text-xs text-white/75 hover:text-white transition-colors cursor-pointer py-2 px-1"
          aria-label="Back to landing page list"
        >
          ←
        </button>

        <div className="relative z-10 max-w-[780px] mx-auto">
          <h1 className="text-[26px] sm:text-[38px] md:text-[42px] font-bold leading-[1.3] tracking-tight text-balance">
            ১০০% অরিজিনাল ভিগা স্প্রে
          </h1>
          <div className="mt-6">
            <CoralButton onClick={scrollToOrderForm} />
          </div>
        </div>
      </section>

      {/* Yellow Notice Bar + Product & 3 Messenger Review Screenshots */}
      <section className="w-full bg-white py-8 sm:py-10 px-4 text-center">
        <div className="max-w-[920px] mx-auto">
          <div className="bg-[#ffc800] text-[#1a1a1a] font-bold text-xs sm:text-[15px] leading-relaxed px-5 py-3 rounded-[2px] shadow-xs">
            এটিতে কোনো ধরনের সাইড ইফেক্ট বা পার্শ্ব প্রতিক্রিয়া নেই কারণ এটি কোনো
            ট্যাবলেট বা ওরাল জাতীয় ওষুধ নয়; এটি আপনার স্কিনকে সুস্থ, সতেজ ও স্বাভাবিক
            রাখতে সহায়তা করে।
          </div>

          <p className="mt-4 text-xs sm:text-sm font-bold text-[#e04838]">
            এটি ভেষজ ও অরিজিনাল ফর্মুলায় তৈরি — হাজারো সন্তুষ্ট কাস্টমারের পছন্দের পণ্য
            ও বিশ্বস্ত ডেলিভারি
          </p>

          <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 items-stretch">
            {/* Product Box + Spray Bottle */}
            <div className="bg-white border border-gray-200 rounded-[4px] p-2 shadow-xs flex items-center justify-center overflow-hidden">
              <img
                src={SPRAY_PRODUCT_IMAGE}
                alt="১০০% অরিজিনাল ব্ল্যাক অ্যান্ড গোল্ড ওয়েলনেস স্প্রে"
                referrerPolicy="no-referrer"
                className="w-full h-full max-h-[280px] object-contain block"
              />
            </div>

            {/* 3 Messenger Review Cards */}
            {REVIEWS.map((review, idx) => (
              <div
                key={idx}
                className="bg-white border border-[#dbe4f0] rounded-[4px] overflow-hidden shadow-xs flex flex-col text-left"
              >
                <div className="bg-[#f3f6fb] border-b border-[#e5eaf2] px-3 py-2 flex items-center justify-between">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="w-6 h-6 rounded-full bg-[#1877f2] text-white text-[10px] font-bold flex items-center justify-center shrink-0">
                      {review.sender.slice(0, 1)}
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11px] font-bold text-[#1c1e21] truncate">
                        {review.sender}
                      </p>
                      <p className="text-[9px] text-[#65676b]">{review.time}</p>
                    </div>
                  </div>
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#1877f2] shrink-0" />
                </div>

                <div className="p-2.5 space-y-2 flex-1 bg-white">
                  {review.messages.map((msg, mIdx) => (
                    <div
                      key={mIdx}
                      className={`flex ${
                        msg.from === 'shop' ? 'justify-end' : 'justify-start'
                      }`}
                    >
                      <p
                        className={`text-[10.5px] leading-snug px-2.5 py-1.5 rounded-xl max-w-[88%] ${
                          msg.from === 'shop'
                            ? 'bg-[#0084ff] text-white'
                            : 'bg-[#f0f2f5] text-[#1c1e21]'
                        }`}
                      >
                        {msg.text}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6">
            <CoralButton onClick={scrollToOrderForm} />
          </div>
        </div>
      </section>

      {/* Dark Benefits Band */}
      <section className="w-full bg-gradient-to-b from-[#2b2928] to-[#1e1d1c] text-white py-12 sm:py-16 px-4">
        <div className="max-w-[780px] mx-auto">
          <h2 className="text-center text-2xl sm:text-[30px] font-bold mb-6">
            উপকারিতা সমূহ:
          </h2>

          <ul className="space-y-3 max-w-[660px] mx-auto text-[14px] sm:text-[15.5px] text-white/95">
            {BENEFITS.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <Check
                  className="w-4 h-4 text-[#f15a4a] shrink-0 mt-1"
                  strokeWidth={2.8}
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-7 text-center">
            <CoralButton onClick={scrollToOrderForm} />
          </div>
        </div>
      </section>

      {/* Video Guide Card + Navy Delivery Notice */}
      <section className="w-full bg-white py-10 sm:py-12 px-4">
        <div className="max-w-[680px] mx-auto space-y-5 text-center">
          <div className="relative rounded-[4px] overflow-hidden border border-gray-200 shadow-md bg-gradient-to-r from-[#f8d7da] via-[#fdf2f4] to-[#f4f4f6] aspect-[16/9] flex items-center justify-between px-6 sm:px-10">
            <div className="text-left max-w-[55%]">
              <div className="bg-[#f5ebd1] border border-[#e0cf9f] px-4 py-3 sm:px-5 sm:py-4 rounded-[2px] shadow-xs rotate-[-1deg]">
                <p className="text-lg sm:text-2xl font-bold text-[#1f2426] leading-tight">
                  How to Use
                  <br />
                  Wellness Spray
                </p>
              </div>
              <p className="mt-2 text-[11px] sm:text-xs font-medium text-[#525866]">
                ব্যবহার বিধি ও বিস্তারিত নির্দেশনা
              </p>
            </div>

            <div className="w-[34%] h-[82%] flex items-center justify-center">
              <img
                src={SPRAY_PRODUCT_IMAGE}
                alt="ব্যবহার বিধি"
                referrerPolicy="no-referrer"
                className="h-full object-contain rounded-md shadow-sm"
              />
            </div>

            <button
              type="button"
              onClick={() => setVideoOpen((prev) => !prev)}
              aria-label="Toggle video guide note"
              className="absolute inset-0 flex items-center justify-center cursor-pointer group"
            >
              <span className="w-14 h-10 bg-[#ff0000] group-hover:scale-105 transition-transform rounded-lg flex items-center justify-center shadow-lg">
                <Play className="w-5 h-5 text-white fill-white ml-0.5" aria-hidden="true" />
              </span>
            </button>
          </div>

          {videoOpen && (
            <p className="text-xs sm:text-sm bg-[#fdf2f0] border border-[#f15a4a]/30 text-[#7c2d24] rounded-[4px] px-4 py-3 text-left">
              ব্যবহার বিধি: পরিষ্কার ও শুষ্ক ত্বকে প্রয়োজন অনুযায়ী হালকা ২-৩ বার স্প্রে করে
              ১৫-২০ মিনিট অপেক্ষা করুন এবং ব্যবহারের পর সাধারণ পানি দিয়ে ধুয়ে ফেলুন।
            </p>
          )}

          {/* Navy Delivery Assurance Bar */}
          <div className="bg-[#0e2d4d] text-white px-5 py-4 rounded-[2px] text-[13px] sm:text-[14.5px] font-medium leading-relaxed flex flex-col sm:flex-row items-center justify-center gap-2.5">
            <ShieldCheck className="w-5 h-5 text-[#ffc800] shrink-0" aria-hidden="true" />
            <span>
              স্যার, অর্ডারের আগেই নিশ্চিন্তে অর্ডার করতে পারেন। আমাদের প্রোডাক্ট
              ডেলিভারি ম্যান দাঁড়িয়ে থাকবেন—অরিজিনাল দেখে নিশ্চিত হয়ে নিতে পারবেন।
              সম্পূর্ণ গোপনীয় প্যাকেজিং ও ক্যাশ অন ডেলিভারি।
            </span>
          </div>

          <div className="pt-1">
            <CoralButton onClick={scrollToOrderForm} />
          </div>
        </div>
      </section>

      {/* Black Pricing Offer Band */}
      <section className="w-full bg-black text-white py-9 sm:py-11 px-4 text-center">
        <div className="max-w-[720px] mx-auto space-y-2">
          <p className="text-xl sm:text-[26px] font-bold">
            রেগুলার প্রাইজ{' '}
            <span className="relative inline-block px-1 text-white/90">
              ১৫০০/=
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-1/2 h-[3px] bg-[#ef4444] -rotate-6 block"
              />
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-1/2 h-[3px] bg-[#ef4444] rotate-6 block"
              />
            </span>{' '}
            টাকা
          </p>
          <p className="text-2xl sm:text-[32px] font-bold text-[#ffc800]">
            অফার প্রাইজ ৯৮০/= টাকা
          </p>
          <p className="text-sm sm:text-base font-medium text-white/90">
            ( সীমিত সময়ের জন্য )
          </p>
          <p className="pt-1 text-[11.5px] sm:text-xs text-white/75">
            ১০০% অরিজিনাল সিল প্যাক। ডেলিভারি চার্জ মাত্র ১০০ টাকা। সারা বাংলাদেশে
            হোম ডেলিভারি।
          </p>
        </div>
      </section>

      {/* Form 1 (Coral-red theme matching Screenshot 1) */}
      <OrderFormOne
        productName="অরিজিনাল ভিগা স্প্রে"
        productPrice={980}
        productImage={SPRAY_PRODUCT_IMAGE}
        variant="coral"
        sectionId="order-form-5"
        headerTitle="আপনার নাম, ঠিকানা ও মোবাইল নম্বরটি লিখে অর্ডার কনফার্ম করুন"
      />

      <footer className="w-full bg-[#2f2f2f] text-gray-300 text-center py-4 px-4 text-[11.5px]">
        Copyright © 2026 All Rights Reserved.
      </footer>
    </div>
  );
}
