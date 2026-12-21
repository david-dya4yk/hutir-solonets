import type { CottageRoom } from "./site";

type RoomShots = Readonly<Partial<Record<CottageRoom, readonly number[]>>>;

/** Shot numbers per cottage and room; files are `cottage-<n>-<room>-<shot>.jpg`. */
const ROOM_SHOTS: Readonly<Partial<Record<number, RoomShots>>> = {
  1: {
    living: [55, 56, 57],
    kitchen: [5, 6, 7],
    bedroom: [8, 9, 10, 11, 14, 15, 16, 19, 20, 21, 22, 25, 26, 27, 28],
    bathroom: [12, 13, 17, 18, 23, 24],
    terrace: [50],
  },
  2: {
    living: [2, 3, 4],
    kitchen: [58, 59],
    bedroom: [60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70],
    terrace: [71, 72],
  },
  3: {
    living: [276],
    kitchen: [78, 79, 80, 81, 83, 84],
    bedroom: [82, 88, 89, 269, 270, 271],
    bathroom: [86, 87, 273, 274],
    terrace: [272],
  },
  5: {
    living: [90, 91, 92, 93, 97, 98, 100, 101, 113],
    kitchen: [102, 103, 104],
    bedroom: [
      105, 106, 107, 114, 115, 116, 119, 120, 121, 122, 123, 124, 125, 126, 127, 128, 129, 130,
    ],
    bathroom: [108, 109, 110, 111, 112, 131],
    terrace: [132],
  },
  6: {
    living: [193, 194, 195, 197, 198, 200, 201, 202, 203],
    kitchen: [196, 199],
    bedroom: [205, 206, 207, 208, 214, 215, 216, 217, 218, 219, 220, 221, 222, 223, 227, 228, 229],
    bathroom: [209, 210, 211, 225, 226],
  },
  7: {
    kitchen: [145, 146, 147, 149, 176, 177, 178, 179, 180, 191, 192],
    bedroom: [
      151, 152, 153, 155, 158, 159, 160, 161, 162, 163, 164, 165, 166, 167, 168, 169, 170, 171, 172,
      173, 174, 175, 181, 182, 183, 184, 185, 186, 187, 232, 233, 234, 235, 236, 237, 238, 239, 241,
      242,
    ],
    bathroom: [156, 157, 188, 189, 190, 230],
    terrace: [143, 144],
  },
};

export const roomPhotos = (n: number, room: CottageRoom): readonly string[] =>
  (ROOM_SHOTS[n]?.[room] ?? []).map(
    (shot) => `/assets/rooms/cottage-${String(n)}-${room}-${String(shot)}.jpg`,
  );
