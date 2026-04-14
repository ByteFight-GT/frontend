"use server";

type MatchNotFoundPageProps = {
  params: Promise<{
    matchUuid: string;
  }>;
};

export default async function MatchNotFoundPage(props: MatchNotFoundPageProps) {
  return (
    <div>
      Match Not Found
    </div>
  );
};
