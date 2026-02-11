export type Icon =
  | { kind: "img"; src: string; alt?: string }
  | { kind: "emoji"; value: string };

export type PickItem = {
  id: string;
  label: string;
  icon?: Icon;
};
