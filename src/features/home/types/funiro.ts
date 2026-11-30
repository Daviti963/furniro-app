export type SetupArea =
  | "shelf"
  | "desk"
  | "dining"
  | "chair"
  | "stools"
  | "bedroom"
  | "frame"
  | "kitchen"
  | "table";

export type SetupPhoto = {
  id: string;
  src: string;
  area: SetupArea;
};