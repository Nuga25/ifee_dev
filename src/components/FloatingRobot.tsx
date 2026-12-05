"use client";

import dynamic from "next/dynamic";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { DialogTitle } from "@radix-ui/react-dialog";
// Lottie and the animation JSON are heavy, so load them after the page is up
const RobotAnimation = dynamic(() => import("./RobotAnimation"), {
  ssr: false,
});

// The chat (and react-markdown) is only needed once the dialog opens
const RagChat = dynamic(() => import("./RagChat"), {
  loading: () => <div className="h-[330px]" />,
});

export default function FloatingRobot() {
  return (
    <div className="flex flex-col items-center gap-3 z-50">
      {/* Dialog trigger */}
      <Dialog>
        <DialogTrigger asChild>
          <div>
            {/* Robot animation */}
            {/* Float and hover-scale both use transform, so they sit on separate elements */}
            <div className="motion-safe:animate-float">
              <div className="w-[120px] h-[120px] md:w-[160px] md:h-[160px] hover:scale-105 transition-transform">
                <RobotAnimation />
              </div>
            </div>
            <button
              className="md:px-6 md:py-2 px-2 py-1 text-[12px] md:text-sm font-bold text-black
              bg-white border border-white/20
              rounded-full shadow-md transition-all
              hover:shadow-[0_0_10px_#C778DD,0_0_30px_#C778DD]
              focus:outline-none focus:ring-2 focus:ring-[#C778DD]/50 "
            >
              Ask AI about me!
            </button>
          </div>
        </DialogTrigger>

        {/* Chatbox Dialog */}
        <DialogContent
          className="w-[95%] bg-[#0A0A0F]/90 border border-white/10
          text-white max-w-md md:w-full rounded-2xl shadow-2xl p-6"
        >
          <DialogTitle>AI chatbox</DialogTitle>
          <h2 className="text-xl font-semibold mb-2">Chat with my AI 🤖</h2>
          <p className="text-sm text-gray-300 mb-4">
            You can ask questions about me, my projects, anything on this site
            and general questions.
          </p>

          <RagChat />
        </DialogContent>
      </Dialog>
    </div>
  );
}

