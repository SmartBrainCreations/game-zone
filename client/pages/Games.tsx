import Layout from "@/components/Layout";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

const games = [
  {
    title: "ZORUN",
    tag: "Action | Arcade Shooter | Unity",
    desc: "A fast-action arcade game where you must protect a dancing cat from hordes of zombies. Features a unique memory-based reload mechanic to keep players engaged and on their toes.",
    video: "/videos/Zorun.mp4",
    download: "/videos/Zorun.mp4",
    image: "/images/Zorun.png",
  },
  {
    title: "NOVA DASH Z",
    tag: "Endless Arcade Survival | Unity",
    desc: "An endless arcade survival game built around a highly addictive core loop. Navigate a spaceship through an increasingly fast asteroid field across distinct lanes — dodge, collect, and blast your way to a new high score.",
    video: "/videos/Nova_Z.mp4",
    download: "/videos/Nova_Z.mp4",
    image: "/images/Nova_Z.png",
  },
  {
    title: "TURBOTOTS DRIVE",
    tag: "Endless Driving Game | Unity",
    desc: "A thrilling endless driving game using gyro movement for intuitive controls. Survive as long as possible while the speed progressively increases.",
    video: "/videos/Turbo.mp4",
    download: "/videos/Turbo.mp4",
    image: "/images/TurboTotsDrive.png",
  },
  {
    title: "DUNKARC",
    tag: "Arcade Basketball | Unity",
    desc: "An addictive arcade game where you launch a watermelon into the hoop. Activate Fire Mode to score big and improve your streak for leaderboard rewards.",
    video: "/videos/dunkarc.mp4",
    download: "/videos/dunkarc.mp4",
    image: "/images/Dunkarc.png",
  },
  {
    title: "IGNITE DROP",
    tag: "Arcade Survival | Unity",
    desc: "A fast-paced endless arcade game where you dodge obstacles and collect power-ups to progress through increasingly challenging stages.",
    video: "/videos/IginteDrop.mp4",
    download: "/videos/IginteDrop.mp4",
    image: "/images/Ignite.png",
  },
  {
    title: "ROBOSTRIDE",
    tag: "Platform Runner | Unity",
    desc: "A platform runner where timing and upgrades matter. Run, jump, and dash through mechanical worlds to unlock achievements.",
    video: null,
    download: null,
    image: "/images/pic2.png",
  },
];

export default function Games() {
  const [selected, setSelected] = useState<any>(null);

  useEffect(() => {
    // prevent background scroll when modal open
    document.body.style.overflow = selected ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [selected]);

  return (
    <Layout>
      <div className="relative overflow-hidden" style={{ backgroundColor: "#170020" }}>
        <div className="relative max-w-screen-xl mx-auto px-5 md:px-10 lg:px-20 py-20">
          <div className="text-center mb-8">
            <h2 className="font-poppins font-bold text-white text-3xl md:text-4xl lg:text-5xl">Games We're Launching</h2>
            <p className="font-poppins text-white/70 mt-3">Real games, real impact, created with student collaboration</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {games.map((g) => (
              <article key={g.title} className="bg-transparent rounded-lg overflow-hidden shadow-lg cursor-pointer" onClick={() => setSelected(g)}>
                <div className="h-44 overflow-hidden bg-[#5F117C]">
                  {g.image ? (
                    <img src={g.image} alt={`${g.title} screenshot`} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full" />
                  )}
                </div>
                <div className="bg-white rounded-b-lg p-6">
                  <h3 className="font-poppins font-bold text-[#5F117C] text-xl mb-2">{g.title}</h3>
                  <div className="text-sm text-gray-600 mb-3">{g.tag}</div>
                  <p className="text-sm text-gray-700">{g.desc}</p>
                </div>
              </article>
            ))}
          </div>

          {/* Modal */}
          {selected && (
            <div className="fixed inset-0 z-50 flex items-center justify-center">
              <div className="absolute inset-0 bg-black/70" onClick={() => setSelected(null)} />
              <div className="relative w-full max-w-4xl mx-4 bg-[#0f0b12] rounded-lg overflow-hidden shadow-2xl">
                {/* video area */}
                <div className="w-full bg-black h-[48vh] md:h-[60vh] flex items-center justify-center">
                  {selected.video ? (
                    <video
                      src={selected.video}
                      controls
                      autoPlay
                      playsInline
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="text-white/60">No preview available</div>
                  )}
                </div>

                {/* content area */}
                <div className="p-6 text-white">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-poppins font-bold text-2xl mb-1">{selected.title}</h3>
                      <div className="text-sm text-white/70 mb-3">{selected.tag}</div>
                    </div>
                    <button onClick={() => setSelected(null)} className="text-white/70 hover:text-white">✕</button>
                  </div>

                  <p className="text-white/80 mb-4">{selected.desc}</p>

                  <div className="mt-4 flex items-center gap-3">
                    {selected.download && (
                      <a href={selected.download} className="inline-flex items-center px-4 py-2 bg-[#5F117C] rounded text-white font-semibold" download>
                        Download
                      </a>
                    )}
                    <button onClick={() => setSelected(null)} className="px-4 py-2 border border-white/20 rounded text-white/90">Close</button>
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="mt-12 text-center">
            <Link to="/contact" className="inline-flex items-center justify-center px-6 py-3 rounded-lg font-poppins font-semibold text-base text-white" style={{ backgroundColor: "#5F117C" }}>
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </Layout>
  );
}
