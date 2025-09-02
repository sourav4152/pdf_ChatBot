'use client'

import PixelBlast from '../reactBits/HomeBackground';
import PixelCard from '../reactBits/Card';
import BasicButton from '../components/common/buttons/BasicButton'

import HeadingText from '../components/common/HeadingText'

export default function Home() {
  return (
    <main className="relative min-h-screen bg-black text-white overflow-x-hidden overflow-y-auto">
      {/* Background */}
      <div className="absolute top-0 left-0 w-full h-screen z-0">
        <PixelBlast color="#FF0000" />
      </div>

      {/* Heading */}
      <div className="flex justify-center items-center absolute top-2 left-0 w-full mt-1">
        <HeadingText headingText="Future-Ready AI Tools for You!" externalClass="text-3xl md:text-5xl font-bold tracking-tight" />
      </div>

      {/* Foreground */}
      <div className="pointer-events-none relative z-10 flex flex-col items-center justify-center h-screen w-full px-4 md:px-12 text-center">

        {/* Description */}
        <p className="max-w-3xl mt-30 text-base md:text-lg text-gray-300 pointer-events-none">
          Unlock cutting-edge AI solutions designed to boost your productivity,
          simplify workflows, and empower your creativity.
          Start exploring tools that are smart, fast, and tailored for you.
        </p>

        {/* Buttons */}
        <div className="flex gap-6 mt-4 pointer-events-auto">
          <BasicButton text="Login" bgBefore='bg-red-400' bgAfter='bg-red-600' />
          <BasicButton text="Signup"  bgAfter='bg-red-600'/>
        </div>

        {/* Tools overview */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl">

          <PixelCard
            variant="pink"
            className="pointer-events-auto relative max-h-32 w-full overflow-hidden rounded-2xl border border-[#27272a]  bg-white/5 backdrop-blur-lg shadow-lg transition-colors duration-200 ease-[cubic-bezier(0.5,1,0.89,1)] select-none flex flex-col"
          >
            <div className="w-full h-full p-2.5 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center text-white">
              <HeadingText headingText="Smart Analytics" externalClass="text-lg font-semibold mb-2" />
              <p className="text-gray-400 text-sm">
                Get actionable insights with AI-driven data processing.
              </p>
            </div>
          </PixelCard>

          <PixelCard
            variant="blue"
            className="pointer-events-auto relative max-h-32 w-full overflow-hidden rounded-2xl border border-[#27272a]  bg-white/5 backdrop-blur-lg shadow-lg transition-colors duration-200 ease-[cubic-bezier(0.5,1,0.89,1)] select-none flex flex-col"
          >
            <div className="w-full h-full p-2.5 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center text-white">
              <HeadingText headingText="Creative Tools" externalClass="text-lg font-semibold mb-2" />
              <p className="text-gray-400 text-sm">
                Generate, design, and innovate with intelligent assistants.
              </p>
            </div>
          </PixelCard>

          <PixelCard
            variant="pink"
            className="pointer-events-auto relative max-h-32 w-full overflow-hidden rounded-2xl border border-[#27272a]  bg-white/5 backdrop-blur-lg shadow-lg transition-colors duration-200 ease-[cubic-bezier(0.5,1,0.89,1)] select-none flex flex-col"
          >
            <div className="w-full h-full p-2.5 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center text-white">
              <HeadingText headingText="Automation" externalClass="text-lg font-semibold mb-2" />
              <p className="text-gray-400 text-sm">
                Save time by automating repetitive tasks effortlessly.
              </p>
            </div>
          </PixelCard>

        </div>

      </div>
    </main>
  );
}
