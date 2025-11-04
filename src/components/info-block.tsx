interface InfoBlockProps {
    title: string;
    desc: string;
    subheading?: string;
}

export default function InfoBlock({ title, desc, subheading }: InfoBlockProps) {
    return (
        <div
            className={`bg-zinc-900 rounded-3xl p-12 flex flex-col w-full text-left max-w-[600px] z-10 transition-all duration-300 ease-in-out hover:cursor-pointer hover:opacity-90 hover:translate-y-2`}
            style={{ boxShadow: "0px 0px 30px 15px rgba(0, 0, 0, 0.8)" }}
        >
            <span className="uppercase text-xl font-bold text-zinc-600 mb-2">{subheading}</span>
            <span className="text-4xl font-bold text-foreground">{title}</span>
            <span className="text-xl mt-8 text-zinc-200 leading-relaxed">{desc}</span>
        </div>
    );
};