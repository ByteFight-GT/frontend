type BracketLayoutProps = {
  children?: React.ReactNode;
  title?: string;
};

export default function BracketLayout({ children, title }: BracketLayoutProps) {
  return (
    <section className="tournament-bracket">
      {title ? <h1 className="tournament-bracket__title">{title}</h1> : null}
      <div className="tournament-bracket__grid">{children}</div>
    </section>
  );
}
