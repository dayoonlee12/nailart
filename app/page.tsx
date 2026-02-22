import AnimatedGradientBackground from "@/components/main/hero/AnimatedGradientBackground";
import HeroSection from "@/components/main/hero/HeroSection";
import Navbar from "@/components/main/Navbar";

export default function Home() {
  return (
    <main className="relative min-h-screen w-full overflow-hidden bg-black">
      <Navbar />
      <AnimatedGradientBackground
        Breathing
        gradientColors={[
          "#3B0000",
          "#1A0000",
          "#0A0A0A",
          "#0A0A0A",
        ]}
        gradientStops={[0, 30, 60, 100]}
        breathingRange={3}
        startingGap={80}
      />
      <HeroSection />
    </main>
  );
}
