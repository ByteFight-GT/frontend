import { TieredSponsors } from "./components";


export default function SponsorPage() {
    return (
        <div className="flex flex-col max-w-6xl px-8 mx-auto gap-8">
            <div className="flex flex-col gap-4">
                <div className="flex flex-row justify-between">
                <h1 className="scroll-m-20 text-4xl font-extrabold tracking-tight lg:text-5xl">
                    Sponsors
                </h1> 
                </div>
                <p className="leading-7">
                    Learn more about our sponsors and sponsorship opportunities!
                </p>
            </div>
            <TieredSponsors/>
        </div>
    );
}