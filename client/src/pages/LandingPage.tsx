import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Phone, Sparkles } from "lucide-react";

export function LandingPage() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen bg-white flex flex-col relative font-sans selection:bg-green-100">
      {/* Header */}
      <title>Tara Doing</title>
      <link rel="icon" type="image/png" href="/TRANSPARENT_LOGO_1764782176888.png" />
      <header className="p-6 flex items-center gap-2">
        <div className="text-[#6b8e23] flex items-center gap-2 font-bold text-2xl tracking-tight">
           <img src="/TRANSPARENT_LOGO_1764782176888.png" alt="TARA" className="h-10 w-auto object-contain" />
           
        </div>
      </header>
      
      <main className="flex-1 flex flex-col items-center justify-center p-4 -mt-12">
        <Card className="w-full max-w-md p-12 flex flex-col items-center text-center shadow-[0_8px_30px_rgb(0,0,0,0.04)] border-0 bg-white rounded-3xl">
          {/* Logo Icon */}
          <div className="mb-8 relative flex justify-center">
             <img src="/TRANSPARENT_LOGO_1764782176888.png" alt="TalentSpotify" className="h-24 w-auto object-contain" />
          </div>

          {/* Title */}
          <h1 className="text-2xl font-bold text-gray-900 mb-2 tracking-wide">TARA</h1>
          
          {/* Subtitle */}
          <p className="text-gray-500 mb-8 text-sm font-medium">
            Your HR performance review voice assistant
          </p>

          {/* Connect Button */}
          <Button 
            onClick={() => setLocation("/assistant")}
            className="w-full bg-[#8ba85b] hover:bg-[#7a944f] text-white font-semibold py-6 rounded-xl text-lg shadow-md transition-all hover:shadow-lg hover:-translate-y-0.5 mb-6"
          >
            <Phone className="mr-2 h-5 w-5 fill-current" />
            Connect with Tara
          </Button>

          {/* Status Indicator */}
          <div className="flex items-center gap-2 text-xs font-medium text-[#8ba85b]">
            <div className="h-2 w-2 rounded-full bg-[#8ba85b] animate-pulse" />
            Voice assistant ready
          </div>
        </Card>

        {/* Footer Pill */}
        <div className="mt-12 bg-white border border-gray-100 shadow-sm rounded-full px-8 py-3 flex flex-col items-center gap-1 text-center">
           <div className="flex items-center gap-2 text-[#d946ef] font-semibold text-sm">
             <Sparkles className="h-4 w-4" />
             Performance reviews made simple
           </div>
           <p className="text-xs text-gray-400 font-medium">
             Natural conversation • Instant insights • Personalized feedback
           </p>
        </div>
      </main>
    </div>
  );
}
