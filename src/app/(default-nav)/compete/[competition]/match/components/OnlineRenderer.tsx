import MatchRenderer from "../old_components/Renderer";

export const OnlineRenderer = ({
  matchUuid,
  slug,
}: {
  matchUuid: string;
  slug: string;
}) => {
  return (
    <MatchRenderer
      matchUuid={matchUuid}
      matchLogSlug={slug}
      showSelector={false}
    />
  );
};
