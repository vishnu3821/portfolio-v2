import Link from "next/link";
import { testimonials } from "@/data";

export const Clients = () => {
  return (
    <section id="testimonials" className="py-20">
      <h1 className="heading">
        My <span className="text-purple">Certifications</span>
      </h1>

      <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
        {testimonials.map((cert, i) => (
          <Link href={cert.link} target="_blank" rel="noopener noreferrer" key={i}>
            <div className="group flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-[#04071D] p-8 transition-all duration-300 hover:border-purple/50 hover:bg-[#0a0e27] shadow-[0_8px_16px_rgb(0_0_0/0.4)]">
              <div>
                <h3 className="mb-2 text-xl font-bold text-white transition-colors group-hover:text-purple md:text-2xl">
                  {cert.name}
                </h3>
                <p className="mb-4 text-sm font-semibold text-white-100 md:text-base">
                  {cert.title}
                </p>
                <p className="text-sm font-normal leading-relaxed text-white-200 md:text-base">
                  {cert.quote}
                </p>
              </div>
              <div className="mt-6 flex items-center font-medium text-purple group-hover:underline">
                View Certificate <span className="ml-2 transition-transform group-hover:translate-x-1">→</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};

