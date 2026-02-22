import AuthCard from "@/components/auth/AuthCard";

// 원하는 유튜브 영상 ID로 교체하세요 (youtube.com/watch?v=XXXXXXXX)
const VIDEO_ID = "mhVgh640FUw";

export default function AuthPage() {
  return (
    <main className="flex h-screen w-full overflow-hidden bg-black">

      {/* Left Panel - 3/5 */}
      <div className="relative hidden lg:flex flex-col w-[60%] h-full">

        {/* YouTube Video - 상단 */}
        <div className="relative w-full h-[62%] overflow-hidden">
          <iframe
            src={`https://www.youtube.com/embed/${VIDEO_ID}?autoplay=1&mute=1&loop=1&playlist=${VIDEO_ID}&controls=0&rel=0&modestbranding=1&iv_load_policy=3`}
            allow="autoplay; encrypted-media"
            className="absolute inset-0 w-[110%] h-[110%] -left-[5%] -top-[5%]"
            style={{ border: "none" }}
          />
          {/* 비디오 오버레이 */}
          <div className="absolute inset-0 bg-black/40" />
          {/* 하단 페이드 */}
          <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-black to-transparent" />
        </div>

        {/* THUMBART - 하단 */}
        <div className="flex flex-1 items-end px-8 pb-8 bg-black">
          <h1
            className="font-black leading-[0.82] tracking-tighter text-white select-none"
            style={{ fontSize: "clamp(72px, 10.5vw, 152px)" }}
          >
            THUMBART
          </h1>
        </div>

        {/* 우측 경계 그라디언트 */}
        <div className="absolute right-0 top-0 bottom-0 w-12 bg-gradient-to-r from-transparent to-black/60 pointer-events-none" />
      </div>

      {/* Right Panel - 2/5 */}
      <div className="flex-1 lg:w-[40%] flex items-center justify-center bg-[#070707] border-l border-white/5">
        <AuthCard />
      </div>

    </main>
  );
}
