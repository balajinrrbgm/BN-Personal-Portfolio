export function CircuitPattern() {
  return (
    <svg className="absolute inset-0 w-full h-full opacity-10" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="circuit" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
          <circle cx="25" cy="25" r="2" fill="currentColor" />
          <circle cx="75" cy="25" r="2" fill="currentColor" />
          <circle cx="25" cy="75" r="2" fill="currentColor" />
          <circle cx="75" cy="75" r="2" fill="currentColor" />
          <path d="M25 25 L75 25 M75 25 L75 75 M75 75 L25 75" stroke="currentColor" strokeWidth="0.5" fill="none" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#circuit)" />
    </svg>
  );
}

export function GridPattern() {
  return (
    <svg className="absolute inset-0 w-full h-full opacity-5" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="grid" x="0" y="0" width="50" height="50" patternUnits="userSpaceOnUse">
          <path d="M 50 0 L 0 0 0 50" fill="none" stroke="currentColor" strokeWidth="0.5" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#grid)" />
    </svg>
  );
}

export function WavePattern() {
  return (
    <svg className="absolute bottom-0 left-0 w-full opacity-20" viewBox="0 0 1440 320" xmlns="http://www.w3.org/2000/svg">
      <path 
        fill="url(#gradient)" 
        fillOpacity="1" 
        d="M0,128L48,144C96,160,192,192,288,197.3C384,203,480,181,576,154.7C672,128,768,96,864,101.3C960,107,1056,149,1152,154.7C1248,160,1344,128,1392,112L1440,96L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
      />
      <defs>
        <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="rgb(59, 130, 246)" />
          <stop offset="50%" stopColor="rgb(147, 51, 234)" />
          <stop offset="100%" stopColor="rgb(236, 72, 153)" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function FloatingElements() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Animated floating circles */}
      <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-blue-400/30 rounded-full animate-ping" style={{ animationDuration: '3s' }} />
      <div className="absolute top-1/3 right-1/3 w-3 h-3 bg-purple-400/30 rounded-full animate-ping" style={{ animationDuration: '4s', animationDelay: '1s' }} />
      <div className="absolute bottom-1/4 left-1/3 w-2 h-2 bg-pink-400/30 rounded-full animate-ping" style={{ animationDuration: '5s', animationDelay: '2s' }} />
      <div className="absolute top-2/3 right-1/4 w-2 h-2 bg-cyan-400/30 rounded-full animate-ping" style={{ animationDuration: '3.5s', animationDelay: '0.5s' }} />
    </div>
  );
}

export function GeometricShapes() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Geometric decorations */}
      <div className="absolute top-10 right-20 w-32 h-32 border border-blue-400/20 rounded-lg transform rotate-12 animate-pulse" />
      <div className="absolute bottom-20 left-20 w-40 h-40 border-2 border-purple-400/20 rounded-full animate-pulse" style={{ animationDuration: '4s' }} />
      <div className="absolute top-1/2 right-10 w-24 h-24 bg-gradient-to-br from-pink-400/10 to-transparent rounded-lg transform -rotate-6" />
    </div>
  );
}
