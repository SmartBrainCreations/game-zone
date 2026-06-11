import { Link } from "react-router-dom";
import Layout from "@/components/Layout";

export default function Index() {
  return (
    <Layout>
      <div className="relative overflow-hidden" style={{ backgroundColor: "#170020" }}>
        {/* Hero Section */}
        <div className="relative w-full min-h-[500px] md:min-h-[600px] lg:min-h-[700px] flex items-center">
          <img
            src="https://api.builder.io/api/v1/image/assets/TEMP/87e514e41e5c0efd936f2fe2b2199b9381bbd76f?width=2880"
            alt="Hero banner"
            className="absolute inset-0 w-full h-full object-cover"
          />
          {/* Glow overlay */}
          <div
            className="absolute pointer-events-none"
            style={{
              width: 'clamp(160px, 22vw, 389px)',
              height: 'clamp(160px, 22vw, 389px)',
              borderRadius: "50%",
              background: "rgba(161,115,178,0.57)",
              filter: "blur(120px)",
              right: "-5%",
              top: "30%",
            }}
          />
          <div className="relative max-w-screen-xl mx-auto px-5 md:px-10 lg:px-20 py-20">
            <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-8">
              <div className="w-full">
                <h1 className="font-poppins font-bold text-white text-4xl md:text-5xl lg:text-6xl leading-tight mb-6 text-left">
                  Welcome to
                  <div className="mt-2 text-5xl md:text-6xl" style={{ color: "#f6b02d" }}>Game Zone</div>
                </h1>
                <p className="font-poppins font-normal text-white text-lg md:text-xl leading-relaxed mb-8 opacity-90 text-left">
                  Structured programs that grow with students — from creative foundations to advanced industry skills.
                </p>
                <div className="flex flex-wrap gap-4">
                  <Link
                    to="/games"
                    className="inline-flex items-center justify-center px-6 py-3 rounded-lg font-poppins font-semibold text-base text-white transition-opacity hover:opacity-90"
                    style={{ backgroundColor: "#f6b02d", color: "#170020" }}
                  >
                    Play Games
                    <span className="ml-3">→</span>
                  </Link>
                </div>
              </div>
              <div className="hidden md:block" />
            </div>
          </div>
        </div>

        {/* Replace 'Why Choose' with Marketing + Stats Section */}
        <div className="relative max-w-screen-xl mx-auto px-5 md:px-10 lg:px-20 py-20">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="font-poppins font-bold text-white text-3xl md:text-4xl lg:text-5xl mb-4">
                Level Up Your <span style={{ color: "#f6b02d" }}>Creativity</span> with Gaming!
              </h2>
              <p className="font-poppins font-normal text-white/80 text-base md:text-lg leading-relaxed mb-6">
                Explore our learner-driven student-powered games — unique creations where imagination meets technology, and ideas transform into interactive adventures. At SBC Games, students don’t just play games; they design, build, and bring them to life. Every character, narrative, and level is crafted with creativity, shaped by design, and powered by innovation. These games represent more than entertainment — they are a showcase of future-ready skills, collaboration, and the limitless potential of young creators.
              </p>
              <div className="flex gap-4">
                <Link to="/programs" className="inline-flex items-center justify-center px-6 py-3 rounded-lg font-poppins font-semibold text-base text-white" style={{ backgroundColor: "#5F117C" }}>
                  Our Programs
                </Link>
                <Link to="/contact" className="inline-flex items-center justify-center px-6 py-3 rounded-lg font-poppins font-semibold text-base text-white border border-white/30">
                  Contact Us
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <img src="/images/pic1.png" alt="screenshot 1" className="w-full rounded-lg object-cover shadow-lg" />
              <img src="/images/pic2.png" alt="screenshot 2" className="w-full rounded-lg object-cover shadow-lg" />
              <img src="/images/pic3.png" alt="screenshot 3" className="w-full rounded-lg object-cover shadow-lg" />
              <img src="/images/pic4.png" alt="screenshot 4" className="w-full rounded-lg object-cover shadow-lg" />
            </div>
          </div>

          <div className="mt-14 text-center">
            <h3 className="font-poppins font-bold text-white text-2xl md:text-3xl mb-4">About Our Game Development Division</h3>
            <p className="font-poppins text-white/70 max-w-3xl mx-auto mb-8">
              We're pioneering a unique approach where education and game development intersect. Our students don't just learn about games — they actively participate in creating real games that get launched and played by thousands of users worldwide.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 md:gap-10">
              <div className="bg-white/6 p-6 rounded-lg w-48">
                <div className="text-3xl font-bold text-white">12+</div>
                <div className="text-white/80">Real Game Launches</div>
              </div>
              <div className="bg-white/6 p-6 rounded-lg w-48">
                <div className="text-3xl font-bold text-white">200+</div>
                <div className="text-white/80">Student Collaborators</div>
              </div>
              <div className="bg-white/6 p-6 rounded-lg w-48">
                <div className="text-3xl font-bold text-white">100+</div>
                <div className="text-white/80">Active Players</div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div
          className="relative py-16 md:py-20"
          style={{ backgroundColor: "rgba(95,17,124,0.3)" }}
        >
          <div
            className="absolute pointer-events-none"
            style={{
              width: 'clamp(140px, 20vw, 389px)',
              height: 'clamp(140px, 20vw, 389px)',
              borderRadius: "50%",
              background: "rgba(161,115,178,0.57)",
              filter: "blur(120px)",
              left: "-5%",
              bottom: "0",
            }}
          />
          <div className="relative max-w-screen-xl mx-auto px-5 md:px-10 lg:px-20 text-center">
            <h2 className="font-poppins font-bold text-white text-3xl md:text-4xl lg:text-5xl mb-6">
              Ready to Start Your Journey?
            </h2>
            <p className="font-poppins font-normal text-white/80 text-base md:text-lg mb-8 max-w-xl mx-auto">
              Join hundreds of students who are building real games and real careers with SBC Games.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center px-10 py-4 rounded-lg font-poppins font-semibold text-base text-white transition-opacity hover:opacity-90"
              style={{ backgroundColor: "#5F117C" }}
            >
              Get In Touch
            </Link>
          </div>
        </div>
      </div>
    </Layout>
  );
}
