import HeroSection from "@/components/HeroSection";
import BookGrid from "@/components/BookGrid";

export default function Home() {
  return (
    <main className="w-full flex flex-col pb-20">
      <HeroSection />
      <BookGrid />
    </main>
  );
}
