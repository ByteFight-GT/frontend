import { useBracket } from "../useBracket";
import { type TournamentMatch } from "../types";

type ConnectorProps = {
  startX: number;
  startY: number;
  endX: number;
  endY: number;
  originMatch: TournamentMatch;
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
    ( 
      // team 1 won
      props.originMatch.teams[0]?.teamUuid === hoveringTeamId
      && props.originMatch.winnerEntryId === props.originMatch.teamOneEntryId
    ) || ( 
      // team 2 won
      props.originMatch.teams[1]?.teamUuid === hoveringTeamId
      && props.originMatch.winnerEntryId === props.originMatch.teamTwoEntryId
    )
  );

  // for path rendering
  const midX = (props.startX + props.endX) / 2;

  if (props.direction === "up") {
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
  } else {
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
}
