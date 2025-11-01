import React from 'react'

export default function SponsorButton() {

  const handleSponsorClick = () => {
    const email = "tkwok7@gatech.edu";
    window.location.href = `mailto:${email}`;
  };

  return (
    
        // Button code
        <button onClick={handleSponsorClick} className="inline-flex h-12 animate-shimmer items-center justify-center rounded-md border border-slate-800 bg-[linear-gradient(110deg,#FFD700,45%,#FFA500,55%,#FFD700)] bg-[length:200%_100%] px-6 font-medium text-black transition-colors focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-0 focus:ring-offset-slate-50">
          Sponsor ByteFight
        </button>
  
  )
}
