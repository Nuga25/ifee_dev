"use client";

import Image from "next/image";
import ProjectCard from "@/components/ProjectCard";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { moreProjects } from "@/data/projects";

const AllProjectsPage = () => {
  const router = useRouter();

  const handleBackClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();

    // Navigate to home page
    router.push("/");

    // Try multiple times to find and scroll to the element
    let attempts = 0;
    const maxAttempts = 10;

    const scrollInterval = setInterval(() => {
      const element = document.getElementById("projects");

      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "start" });
        clearInterval(scrollInterval); // Stop trying once successful
      }

      attempts++;
      if (attempts >= maxAttempts) {
        clearInterval(scrollInterval); // Give up after 10 attempts
      }
    }, 100); // Check every 100ms
  };

  return (
    <section className="px-10 sm:px-32 py-20 bg-bg-dark">
      <div className="mb-8">
        <Link
          href="/#projects"
          onClick={handleBackClick}
          className="text-sm text-my-primary underline cursor-pointer"
        >
          &larr; Back
        </Link>
      </div>

      <h2 className="font-semibold text-[20px] text-white lg:text-[32px] flex items-center mb-6">
        <span className="text-my-primary">/</span>more-projects{" "}
        <span className="ml-6">
          <Image
            src="/assets/line.png"
            alt="line"
            width={22}
            height={1}
            className="sm:60 w-32 h-[0.5px]"
          />
        </span>
      </h2>

      {/* Grid layout */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-16 mt-10 md:mt-20 text-white">
        {moreProjects.map((project) => (
          <ProjectCard
            key={project.title}
            title={project.title}
            subtitle={project.subtitle}
            thumbnail={project.thumbnail ?? ""}
            stack={project.stack}
            liveUrl={project.liveUrl}
            githubUrl={project.githubUrl}
          />
        ))}
      </div>
      <p className="text-white mt-20">
        check out more on my github{" "}
        <a
          href="https://github.com/Nuga25"
          target="_blank"
          rel="noopener noreferrer"
          className="text-my-primary underline"
        >
          here!
        </a>
      </p>
    </section>
  );
};

export default AllProjectsPage;
