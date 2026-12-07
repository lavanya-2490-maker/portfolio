import './BackgroundEffects.css';

const PARTICLES = [
  { top: '12%', left: '8%', size: 4, delay: '0s', duration: '11s' },
  { top: '24%', left: '84%', size: 5, delay: '1.5s', duration: '14s' },
  { top: '42%', left: '14%', size: 3, delay: '2.8s', duration: '12s' },
  { top: '58%', left: '91%', size: 4, delay: '0.8s', duration: '15s' },
  { top: '74%', left: '22%', size: 5, delay: '3.2s', duration: '13s' },
  { top: '82%', left: '72%', size: 3, delay: '2s', duration: '10s' },
  { top: '18%', left: '52%', size: 3, delay: '4s', duration: '16s' },
  { top: '64%', left: '46%', size: 4, delay: '1.1s', duration: '12s' },
];

export default function BackgroundEffects() {
  return (
    <div className="bg-effects" aria-hidden="true">
      <div className="bg-grid" />
      <div className="bg-orb bg-orb--purple" />
      <div className="bg-orb bg-orb--blue" />
      <div className="bg-orb bg-orb--pink" />
      {PARTICLES.map((particle, idx) => (
        <span
          key={idx}
          className="bg-particle"
          style={{
            top: particle.top,
            left: particle.left,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            animationDelay: particle.delay,
            animationDuration: particle.duration,
          }}
        />
      ))}
    </div>
  );
}
