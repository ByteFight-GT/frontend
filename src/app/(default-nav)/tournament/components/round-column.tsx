type RoundColumnProps = {
  children?: React.ReactNode;
  label?: string;
};

export default function RoundColumn({ children, label }: RoundColumnProps) {
  return (
    <div className="tournament-round">
      {label ? <h2 className="tournament-round__label">{label}</h2> : null}
      <div className="tournament-round__matches">{children}</div>
    </div>
  );
}
