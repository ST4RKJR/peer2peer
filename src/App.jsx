import "./App.css";
import DotGrid from "./components/DotGrid";
import GooeyNav from "./components/GooeyNav";
import GlitchText from "./components/GltichText";
import BlurText from "./components/BlurText";

function App() {
  const items = [
    { label: "Home", href: "#" },
    { label: "Share", href: "#" },
    { label: "History", href: "#" },
    { label: "Support", href: "#" },
    { label: "Login", href: "#" },
  ];


  return (
    <div className="w-screen h-screen relative overflow-hidden bg-black">
      <div className="absolute inset-0">
        <DotGrid
          dotSize={4}
          gap={15}
          baseColor="#2F293A"
          proximity={120}
          shockRadius={250}
          shockStrength={10}
          resistance={750}
          returnDuration={1.0}
        />
      </div>

      {/* Foreground Content - Navigation */}
      <div className="absolute top-8 left-1/2 -translate-x-1/2 z-10 w-auto">
        <GooeyNav
          items={items}
          particleCount={15}
          particleDistances={[90, 10]}
          particleR={100}
          initialActiveIndex={0}
          animationTime={600}
          timeVariance={300}
          colors={[1, 2, 3, 1, 2, 3, 1, 4]}
        />
      </div>

      {/* Centered Content */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 pointer-events-none flex flex-col items-center justify-center gap-4 w-full px-4">
        <div className="text-5xl sm:text-7xl md:text-8xl font-bold">
          <GlitchText
            speed={1}
            enableShadows
            enableOnHover={false}
            className="custom-class text-inherit"
          >
            Node Drop
          </GlitchText>
        </div>
        <BlurText
          text="A sharing network which will allow users to share files directly to each other instead of downloading from a central server."
          delay={150}
          animateBy="words"
          direction="bottom"
          className="text-lg sm:text-xl md:text-2xl text-gray-400 font-medium text-center justify-center max-w-3xl mx-auto"
        />
      </div>
    </div>
  );
}

export default App;
