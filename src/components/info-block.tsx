interface InfoBlockProps {
	title: string;
	desc: string;
	subheading?: string;
}

export default function InfoBlock({ title, desc, subheading }: InfoBlockProps) {
	return (
		<div className={`bg-background border border-gold-gradient rounded-xl p-12 w-full max-w-[600px] landing-card-shadow`}>
			<h4 className="uppercase text-xl font-bold text-muted-foreground mb-2">{subheading}</h4>
			<h3 className="text-4xl font-bold text-foreground">{title}</h3>
			<p className="text-xl mt-8 text-zinc-200 leading-relaxed">{desc}</p>
		</div>
	);
};