import { useBracket } from "../../useBracket";
import { type TournamentMatch } from "../../types";

type ConnectorProps = {
  startX: number;
  startY: number;
  endX: number;
  endY: number;
  srcMatch: TournamentMatch;
  destMatch: TournamentMatch;
  direction: "up" | "down";
};

export const CONNECTOR_LINE_CURVE_RADIUS = 20; // px

/**
 * Draws a curvy bracket "elbow" connecting two matches across consecutive rounds.
 */
export default function ConnectorLine(props: ConnectorProps) {

  const { hoveringTeamId } = useBracket();
  
  // light up if the team being hovered won the origin match
  const shouldLightUp = (
    [
      props.srcMatch.teamOneUuid, 
      props.srcMatch.teamTwoUuid,
      props.destMatch.teamOneUuid,
      props.destMatch.teamTwoUuid,
    ].includes(hoveringTeamId)
  );

  // for path rendering
  const midX = (props.startX + props.endX) / 2;

  return (
    <path
    d={`
      M ${props.startX} ${props.startY}
      H ${midX - CONNECTOR_LINE_CURVE_RADIUS}
      A ${CONNECTOR_LINE_CURVE_RADIUS} ${CONNECTOR_LINE_CURVE_RADIUS} 0 0 1 ${midX} ${props.startY + CONNECTOR_LINE_CURVE_RADIUS}
      V ${props.endY - CONNECTOR_LINE_CURVE_RADIUS}
      A ${CONNECTOR_LINE_CURVE_RADIUS} ${CONNECTOR_LINE_CURVE_RADIUS} 0 0 0 ${midX + CONNECTOR_LINE_CURVE_RADIUS} ${props.endY}
      H ${props.endX}
    `}
    stroke={shouldLightUp? "hsl(var(--muted-foreground))" : "hsl(var(--foreground))"}
    fill="none" />
  )
}