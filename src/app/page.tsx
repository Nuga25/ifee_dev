import Image from "next/image";
import FloatingRobot from "@/components/FloatingRobot";
import CustomCursor from "@/components/CustomCursor";
import Navbar from "@/components/Navbar";
import AboutSection from "@/components/sections/AboutSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import ExperienceSection from "@/components/sections/ExperienceSection";
import ContactSection from "@/components/sections/ContactSection";

const CV_PATH = "/files/001-Ifeoluwa_Osinuga-Software-Engineer-CV.pdf";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-[#0A0A0F] overflow-hidden">
      {/* Custom Cursor */}
      <div className="hidden lg:block">
        <CustomCursor />
      </div>

      {/* bg images */}
      <Image
        src="/assets/dots-small.svg"
        alt=""
        className="absolute top-16 left-10 sm:left-40 md:left-80 w-10 sm:w-16"
        width={80}
        height={80}
      />
      <Image
        src="/assets/pattern-small.svg"
        alt=""
        className="absolute top-64 right-0 w-14 md:w-16 opacity-30"
        width={80}
        height={80}
      />
      <Image
        src="/assets/pattern-big.svg"
        alt=""
        className="absolute top-96 left-10 sm:left-1/4 w-28 md:w-36 opacity-30"
        width={140}
        height={140}
      />
      <Image
        src="/assets/dots-small.svg"
        alt=""
        className="absolute top-[650px] right-10 sm:right-44 w-10 sm:w-16"
        width={80}
        height={80}
      />
      <Image
        src="/assets/ellipse-large.png"
        alt=""
        className="absolute top-[-150px] right-[-150px] w-[250px] sm:w-[540px]"
        width={540}
        height={540}
      />
      <Image
        src="/assets/ellipse-large.png"
        alt=""
        className="absolute top-[420px] left-[-120px] w-[250px] sm:w-[540px]"
        width={540}
        height={540}
      />

      <section className="relative z-10">
        <Navbar />

        <main className="text-white min-h-screen px-4 sm:px-8">
          {/* SEO boost */}
          <h1 className="sr-only">Ifeoluwa Osinuga Portfolio</h1>

          {/* home page */}
          <section
            className="relative min-h-[100vh] flex flex-col justify-between lg:gap-0 md:gap-[270px] gap-[230px]"
            id="home"
          >
            <div className="flex flex-col justify-center items-center text-center mt-[22vh] sm:mt-[35vh] px-4">
              <h1 className="font-fira-code font-bold text-[26px] sm:text-[38px] md:text-[46px] mb-2">
                Hi! I&apos;m <span className="text-my-primary">Ifeoluwa Osinuga</span>,
              </h1>
              <h2 className="font-medium text-[20px] sm:text-[26px] md:text-[34px] leading-tight">
                Software Engineer
              </h2>

              <p className="font-manrope text-white/80 text-[15px] sm:text-[17px] italic mt-3 leading-tight">
                Frontend-focused, fullstack-capable.
              </p>

              <p className="font-manrope text-white/70 text-[15px] sm:text-[16px] max-w-[560px] mt-5 leading-relaxed">
                I build web apps with React, Next.js, TypeScript, and Tailwind CSS,
                with fullstack and cloud exposure from real production work.
              </p>

              <div className="flex gap-4 mt-8">
                <a
                  href="#projects"
                  className="px-5 py-2.5 rounded-full bg-my-primary text-black font-semibold text-[14px] hover:opacity-90 transition-all"
                >
                  View Projects
                </a>
                <a
                  href="#contact"
                  className="px-5 py-2.5 rounded-full border border-white/30 text-white font-semibold text-[14px] hover:bg-white/10 transition-all"
                >
                  Contact Me
                </a>
              </div>
            </div>

            {/* CV button */}

            <div className="fixed bottom-5 left-6 z-40">
              <a
                href={CV_PATH}
                download
                aria-label="Download CV"
                className="z-30 flex items-center w-auto px-3 py-2 rounded-full border border-white/20 bg-white/1 backdrop-blur-sm text-white font-semibold transition-all duration-300 ease-in-out hover:shadow-[0_0_12px_#c779dd] hover:border-purple-400/50 active:shadow-[0_0_40px_#c779dd] active:scale-95 shadow-[inset_1px_1px_1px_rgba(255,255,255,0.8)]"
              >
                <span className="text-my-primary mr-1">{"{"}</span>
                CV{" "}
                <Image
                  src="/assets/download-icon.svg"
                  alt=""
                  width={25}
                  height={25}
                />
                <span className="text-my-primary ml-1">{"}"}</span>
              </a>
            </div>

            {/* Center: arrow */}
            {/* <div>
              <a href="#about">
                <Image
                  src="/assets/arrow.svg"
                  alt="arrow icon"
                  width={30}
                  height={30}
                  className="sm:w-[60px] md:flex hidden animate-bounce cursor-pointer sticky left-1/2"
                />
              </a>
            </div> */}

            {/* Robot */}
            <div className="absolute bottom-6 right-3">
              <FloatingRobot />
            </div>
          </section>

          <AboutSection />

          <ProjectsSection />

          <ExperienceSection />

          <ContactSection />
        </main>

        <footer className="text-center py-3 mb-0">
          <small className="text-white text-[10px]">
            Designed and Coded With 💜 by{" "}
            <a
              href="https://www.linkedin.com/in/osinugaifeoluwa"
              target="_blank"
              className="underline text-my-primary"
            >
              ifee_xoxo
            </a>
            . Copyright &copy; {new Date().getFullYear()}
          </small>
        </footer>

        {/* social links */}
        <div className="fixed top-0 left-3 sm:left-6 z-20 sm:block hidden">
          <div className="flex justify-center items-center">
            <Image
              src="/assets/line-vertical.png"
              alt=""
              width={2}
              height={0}
              className="sm:h-48 h-64 opacity-40"
            />
          </div>

          <div className="flex flex-col gap-2 sm:gap-3 mt-6 sm:mt-10">
            <a href="https://github.com/Nuga25" target="_blank">
              <Image
                src="/assets/github-icon.svg"
                alt="GitHub"
                width={35}
                height={35}
                className="sm:w-[45px] hover:scale-110 transition-all"
              />
            </a>
            <a
              href="https://www.linkedin.com/in/osinugaifeoluwa/"
              target="_blank"
            >
              <Image
                src="/assets/linkedIn-icon.svg"
                alt="LinkedIn"
                width={35}
                height={35}
                className="sm:w-[45px] hover:scale-110 transition-all"
              />
            </a>
            <a href="mailto:osinugaifeoluwa1@gmail.com" target="_blank">
              <Image
                src="/assets/gmail-icon.svg"
                alt="Gmail"
                width={35}
                height={35}
                className="sm:w-[45px] hover:scale-110 transition-all"
              />
            </a>
            <a href="https://wa.me/+2349160591907" target="_blank">
              <Image
                src="/assets/whatsapp-icon.svg"
                alt="WhatsApp"
                width={35}
                height={35}
                className="sm:w-[45px] hover:scale-110 transition-all"
              />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
