// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCalendarDays } from '@fortawesome/free-solid-svg-icons';
import SignupButton from "@/components/signup-button";
export default function Home() {
  return (
    <main className="flex flex-col py-8 gap-16 h-full">            
      {/* Hero Section */}
      <section className="w-full bg-background flex items-center justify-center h-full">
        <div className="container px-4 md:px-6 mx-auto">
          <div className="flex flex-row items-center text-left flex-1 h-full">
            <div className="flex flex-col space-y-4 text-left">
              <h1 className="scroll-m-20 text-4xl font-extrabold tracking-tight lg:text-5xl">
                Welcome to <span className="text-yellow-400">ByteFight</span>
              </h1>
              <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
              Your gateway at <span className="text-yellow-400">Georgia Tech</span> to Git Gud at algorithms and<br />
              compete for glory.              </p>
              <div className="flex items-center space-x-4">
                <FontAwesomeIcon icon={faCalendarDays} className="text-small" />
                <div className="font-bold">March 10th - April 6th</div>
                <SignupButton />
              </div>
            </div>
            <div className="flex-1 flex justify-center items-center">
              <video height={480} width={480} autoPlay muted loop preload="none">
                <source src="/snakeexample.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}