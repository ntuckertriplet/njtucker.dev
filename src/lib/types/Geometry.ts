export type Geometry = {
  frameSize: number | string;
  seatTubeLength: number;
  topTubeHorizontal: number;
  topTubeActual?: number;
  headTubeAngle: number;
  seatTubeAngle: number;
  headTubeLength: number;
  wheelbase: number;
  frontCenter?: number;
  chainStayLength: number;
  bottomBracketDrop: number;
  bottomBracketHeight?: number;
  forkRake?: number;
  trail?: number;
  stack: number;
  reach: number;
};
