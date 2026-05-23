import { useEffect, useState } from "react";
import Particles from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";

const ParticlesBackground = () => {
  const [init, setInit] = useState(false);

  useEffect(() => {
    initParticles();
  }, []);

  const initParticles = async () => {
    await loadSlim(window.tsParticles);
    setInit(true);
  };

  if (!init) return null;

  return (
    <Particles
      id="tsparticles"
      options={{
        background: {
          color: {
            value: "#0f172a",
          },
        },

        fpsLimit: 60,

        interactivity: {
          events: {
            onHover: {
              enable: true,
              mode: "repulse",
            },
          },

          modes: {
            repulse: {
              distance: 120,
            },
          },
        },

        particles: {
          color: {
            value: "#38bdf8",
          },

          links: {
            color: "#38bdf8",
            distance: 150,
            enable: true,
            opacity: 0.5,
            width: 1,
          },

          move: {
            enable: true,
            speed: 2,
          },

          number: {
            value: 60,
          },

          opacity: {
            value: 0.5,
          },

          size: {
            value: { min: 1, max: 5 },
          },
        },

        fullScreen: {
          enable: true,
          zIndex: -1,
        },

        detectRetina: true,
      }}
    />
  );
};

export default ParticlesBackground;
