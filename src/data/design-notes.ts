import type { CropId } from "./studio-content";

interface DesignNote {
  x: number;
  y: number;
  title: string;
  detail: string;
}

export const designNotes: Partial<Record<CropId, DesignNote[]>> = {
  ledge: [
    {
      x: 60,
      y: 35,
      title: "Lime plaster",
      detail: "A fine, matte finish catches the shifting shadows of the garden without reflecting glare.",
    },
    {
      x: 79,
      y: 63,
      title: "Low seating",
      detail: "A low back keeps the garden in view from the entrance and leaves the window wall open.",
    },
  ],
  room: [
    { x: 61, y: 32, title: "Pendant light", detail: "A single warm pool of light brings faces into focus against the cool evening sky." },
    { x: 73, y: 55, title: "White oak", detail: "A matte oil finish softens reflections on the tabletop during long meetings." },
  ],
  dining: [
    {
      x: 67,
      y: 30,
      title: "Curved concrete",
      detail: "The canopy follows the sweep of the counter, drawing the eye towards the open kitchen.",
    },
    {
      x: 80,
      y: 70,
      title: "Concealed light",
      detail: "A softly lit counter guides guests through the room while the tables stay intimate.",
    },
  ],
  pavilion: [
    { x: 64, y: 29, title: "Roof opening", detail: "Deep concrete edges frame the tree canopy and let sunlight travel across the floor." },
    {
      x: 74,
      y: 69,
      title: "Gallery floor",
      detail: "A polished surface carries daylight deeper into the gallery, lifting the shadows around each work.",
    },
  ],
};
