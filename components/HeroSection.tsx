import Image from "next/image";
import { Plus } from "lucide-react";
import Link from "next/link";

export default function HeroSection() {
  return (
    <div className="w-full max-w-[1440px] px-5 sm:px-10 lg:px-[100px] mx-auto mt-6 sm:mt-10 mb-6 sm:mb-9">
      <div className="w-full max-w-[1240px] bg-[#F3E4C7] rounded-[14px] relative overflow-hidden mx-auto">
        
        {/* Container with proper height */}
        <div className="relative min-h-[500px] sm:min-h-[450px] lg:min-h-[352px]">
          
          {/* Hero Illustration - Responsive positioning */}
          <div className="absolute right-0 top-0 w-[180px] h-[180px] sm:w-[250px] sm:h-[250px] md:w-[320px] md:h-[320px] lg:w-[422px] lg:h-[352px] lg:left-[466px] opacity-20 sm:opacity-40 lg:opacity-100 z-0">
            <Image
              src="/images/hero-image.png"
              alt="Hero Illustration"
              fill
              className="object-contain"
              priority
              unoptimized
            />
          </div>

          {/* Content Wrapper */}
          <div className="relative z-10 flex flex-col lg:flex-row lg:items-start lg:justify-between p-6 sm:p-8 lg:p-0">
            
            {/* Left Text Block */}
            <div className="lg:absolute lg:left-[50px] lg:top-[68px] flex flex-col gap-5 sm:gap-6 lg:gap-[30px] w-full lg:w-[511px]">
              <div className="flex flex-col gap-4 sm:gap-5 lg:gap-[20px]">
                <h1 className="font-serif font-semibold text-3xl sm:text-4xl md:text-5xl lg:text-[48px] leading-tight lg:leading-[54px] tracking-[-0.02em] text-[#000000]">
                  Your Library
                </h1>
                <p className="font-sans font-normal text-base sm:text-lg lg:text-[20px] leading-6 sm:leading-7 lg:leading-[28px] text-[#3D485E]">
                  Convert your books into interactive AI conversations. Listen, learn, and discuss your favorite reads.
                </p>
              </div>
              <Link href="/add">
                <button className="flex flex-row justify-center items-center gap-2 p-3 sm:p-[12px] w-full sm:w-[240px] h-12 sm:h-[56px] bg-[#FFFFFF] rounded-[10px] hover:opacity-90 hover:shadow-md transition-all">
                  <Plus className="w-5 h-5 sm:w-[24px] sm:h-[24px] text-[#212A3B]" />
                  <span className="font-serif font-bold text-base sm:text-lg lg:text-[20px] leading-none text-[#212A3B]">
                    Add new book
                  </span>
                </button>
              </Link>
            </div>

            {/* Steps Card */}
            <div className="lg:absolute lg:left-[918px] lg:top-[31px] mt-6 lg:mt-0 flex flex-col gap-5 sm:gap-6 lg:gap-[32px] p-5 sm:p-6 lg:p-[20px] bg-[#FFFFFF] rounded-[10px] shadow-[0px_4px_20px_rgba(0,0,0,0.05)] w-full sm:w-auto lg:w-[282px]">
              {/* Step 1 */}
              <div className="flex flex-row items-center gap-4 sm:gap-[18px]">
                <div className="flex flex-row justify-center items-center w-9 h-9 sm:w-[36px] sm:h-[36px] bg-[#FFF6E5] border-[1px] border-[#212A3B] rounded-full shrink-0">
                  <span className="font-archivo font-semibold text-sm sm:text-[16px] leading-none text-[#212A3B]">1</span>
                </div>
                <div className="flex flex-col gap-1 sm:gap-[8px] flex-1">
                  <span className="font-sans font-semibold text-base sm:text-lg lg:text-[20px] leading-tight lg:leading-[28px] text-[#222C37]">Upload PDF</span>
                  <span className="font-sans font-normal text-sm sm:text-base lg:text-[18px] leading-tight lg:leading-[26px] text-[#222C37]">Add your book file</span>
                </div>
              </div>
              
              {/* Step 2 */}
              <div className="flex flex-row items-center gap-4 sm:gap-[18px]">
                <div className="flex flex-row justify-center items-center w-9 h-9 sm:w-[36px] sm:h-[36px] bg-[#FFF6E5] border-[1px] border-[#212A3B] rounded-full shrink-0">
                  <span className="font-archivo font-semibold text-sm sm:text-[16px] leading-none text-[#212A3B]">2</span>
                </div>
                <div className="flex flex-col gap-1 sm:gap-[8px] flex-1">
                  <span className="font-sans font-semibold text-base sm:text-lg lg:text-[20px] leading-tight lg:leading-[28px] text-[#222C37]">AI Processing</span>
                  <span className="font-sans font-normal text-sm sm:text-base lg:text-[18px] leading-tight lg:leading-[26px] text-[#222C37]">We analyze the content</span>
                </div>
              </div>

              {/* Step 3 */}
              <div className="flex flex-row items-center gap-4 sm:gap-[18px]">
                <div className="flex flex-row justify-center items-center w-9 h-9 sm:w-[36px] sm:h-[36px] bg-[#FFF6E5] border-[1px] border-[#212A3B] rounded-full shrink-0">
                  <span className="font-archivo font-semibold text-sm sm:text-[16px] leading-none text-[#212A3B]">3</span>
                </div>
                <div className="flex flex-col gap-1 sm:gap-[8px] flex-1">
                  <span className="font-sans font-semibold text-base sm:text-lg lg:text-[20px] leading-tight lg:leading-[28px] text-[#222C37]">Voice Chat</span>
                  <span className="font-sans font-normal text-sm sm:text-base lg:text-[18px] leading-tight lg:leading-[26px] text-[#222C37]">Discuss with AI</span>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
