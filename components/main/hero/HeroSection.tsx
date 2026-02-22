"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 32 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.6, delay, ease: [0.25, 0.1, 0.25, 1] as [number, number, number, number] } },
});

const MOCK_THUMBNAILS = [
  {
    id: 1,
    title: "10분만에 마스터하는\n파이썬 기초",
    tag: "교육",
    gradient: "from-blue-600 to-cyan-500",
    views: "124만회",
  },
  {
    id: 2,
    title: "2024 최신 맛집 TOP 10\n서울 핫플 총정리",
    tag: "먹방",
    gradient: "from-orange-500 to-red-500",
    views: "89만회",
  },
  {
    id: 3,
    title: "AI로 월 500만원\n버는 법 공개",
    tag: "정보",
    gradient: "from-purple-600 to-pink-500",
    views: "231만회",
  },
  {
    id: 4,
    title: "게임 고수들만 아는\n숨겨진 치트키",
    tag: "게임",
    gradient: "from-green-500 to-emerald-600",
    views: "67만회",
  },
];

const STATS = [
  { value: "10만+", label: "생성된 썸네일" },
  { value: "5,000+", label: "유튜버" },
  { value: "3.2x", label: "평균 CTR 향상" },
];

export default function HeroSection() {
  return (
    <section className="relative z-10 flex flex-col items-center justify-center min-h-screen px-6 pt-24 pb-16 text-center">
      {/* Badge */}
      <motion.div {...fadeUp(0)} className="mb-6">
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/20 bg-white/5 text-sm text-white/70 backdrop-blur-sm">
          <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
          AI 기반 유튜브 썸네일 생성 서비스
        </span>
      </motion.div>

      {/* Headline */}
      <motion.h1
        {...fadeUp(0.1)}
        className="text-5xl md:text-7xl font-bold text-white mb-6 leading-[1.15] tracking-tight"
      >
        클릭을 부르는{" "}
        <span className="bg-gradient-to-r from-red-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
          썸네일
        </span>
        ,<br />
        AI가 10초 만에 완성
      </motion.h1>

      {/* Subheadline */}
      <motion.p
        {...fadeUp(0.2)}
        className="text-lg md:text-xl text-white/55 mb-10 max-w-xl leading-relaxed"
      >
        제목만 입력하면 끝.<br />
        Thumbart AI가 조회수를 높이는 썸네일을 즉시 생성해 드립니다.
      </motion.p>

      {/* CTA Buttons */}
      <motion.div {...fadeUp(0.3)} className="flex flex-col sm:flex-row gap-3 mb-16">
        <Link href="/auth" className="px-8 py-4 rounded-xl bg-red-500 hover:bg-red-600 text-white font-semibold text-base transition-all duration-200 hover:scale-105 shadow-lg shadow-red-500/30">
          무료로 시작하기
        </Link>
        <button className="px-8 py-4 rounded-xl border border-white/20 bg-white/5 hover:bg-white/10 text-white font-semibold text-base transition-all duration-200 backdrop-blur-sm">
          예시 보기 →
        </button>
      </motion.div>

      {/* Thumbnail Mockup Cards */}
      <motion.div
        {...fadeUp(0.4)}
        className="w-full max-w-4xl grid grid-cols-2 md:grid-cols-4 gap-3 mb-16"
      >
        {MOCK_THUMBNAILS.map((thumb, i) => (
          <motion.div
            key={thumb.id}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.45 + i * 0.07 } }}
            whileHover={{ scale: 1.04, y: -4 }}
            className="relative aspect-video rounded-xl overflow-hidden cursor-pointer group"
          >
            {/* Gradient BG */}
            <div className={`absolute inset-0 bg-gradient-to-br ${thumb.gradient} opacity-80`} />
            {/* Noise overlay */}
            <div className="absolute inset-0 bg-black/20" />
            {/* Tag */}
            <span className="absolute top-2 left-2 text-[10px] font-bold text-white bg-black/40 px-2 py-0.5 rounded-full backdrop-blur-sm">
              {thumb.tag}
            </span>
            {/* AI Badge */}
            <span className="absolute top-2 right-2 text-[9px] font-bold text-white bg-white/20 px-1.5 py-0.5 rounded backdrop-blur-sm">
              AI
            </span>
            {/* Title */}
            <div className="absolute inset-0 flex items-end p-2.5">
              <p className="text-white font-bold text-[11px] leading-tight text-left whitespace-pre-line drop-shadow-md">
                {thumb.title}
              </p>
            </div>
            {/* Views on hover */}
            <div className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
              <p className="text-white text-xs font-semibold">{thumb.views} 달성</p>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Divider */}
      <motion.div {...fadeUp(0.7)} className="w-px h-8 bg-white/10 mb-8" />

      {/* Stats */}
      <motion.div {...fadeUp(0.75)} className="flex gap-10 md:gap-16 text-center">
        {STATS.map((stat) => (
          <div key={stat.label}>
            <p className="text-2xl md:text-3xl font-bold text-white">{stat.value}</p>
            <p className="text-xs md:text-sm text-white/40 mt-1">{stat.label}</p>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
