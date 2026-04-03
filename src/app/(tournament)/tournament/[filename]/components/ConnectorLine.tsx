import { type TournamentMatch } from "../../types";

type ConnectorProps = {
  startX: number;
  startY: number;
  endX: number;
  endY: number;
  srcMatch: TournamentMatch;
  destMatch: TournamentMatch;
};

export const CONNECTOR_LINE_CURVE_RADIUS = 16; // px

/**
 * Draws a curvy bracket "elbow" connecting two matches across consecutive rounds.
 */
export default function ConnectorLine(props: ConnectorProps) {

  // for path rendering
  const midX = (props.startX + props.endX) / 2;


  // if endY is the same as startY, then the line is perfectly horizontal and we can just draw a straight line
  if (props.startY === props.endY) {
    return (
      <line
      x1={props.startX}
      y1={props.startY}
      x2={props.endX}
      y2={props.endY}
      stroke={"hsl(var(--secondary-foreground))"} />
    )
  }


  const isUpward = (props.startX < props.endX) === (props.startY > props.endY);

  if (isUpward) {
    return (
      <path
      d={`
        M ${props.startX} ${props.startY}
        H ${midX - CONNECTOR_LINE_CURVE_RADIUS}
        A ${CONNECTOR_LINE_CURVE_RADIUS} ${CONNECTOR_LINE_CURVE_RADIUS} 0 0 0 ${midX} ${props.startY - CONNECTOR_LINE_CURVE_RADIUS}
        V ${props.endY + CONNECTOR_LINE_CURVE_RADIUS}
        A ${CONNECTOR_LINE_CURVE_RADIUS} ${CONNECTOR_LINE_CURVE_RADIUS} 0 0 1 ${midX + CONNECTOR_LINE_CURVE_RADIUS} ${props.endY}
        H ${props.endX}
      `}
      stroke={"hsl(var(--secondary-foreground))"}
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
      stroke={"hsl(var(--secondary-foreground))"}
      fill="none" />
    )
  }
}