export const places = [
  {"id": "corniche", "name": "Nile Corniche", "node": 1},
  {"id": "square", "name": "Clock Square", "node": 0},
  {"id": "station", "name": "Damietta Railway Station", "node": 3},
  {"id": "library", "name": "Misr Public Library", "node": 4},
  {"id": "garden", "name": "Bint El Shati Garden", "node": 5},
];

export const nodes = [
  [484, 408],
  [259, 272],
  [405, 490],
  [665, 472],
  [690, 242],
  [554, 195],
  [582, 343],
  [342, 272],
  [413, 241],
  [472, 268],
  [486, 332],
  [520, 359],
  [566, 423],
  [649, 390],
  [706, 349],
  [644, 303],
  [628, 242],
  [532, 266],
  [444, 440],
  [580, 472],
  [309, 392],
  [371, 376],
  [476, 507],
  [738, 472],
  [757, 303],
  [404, 206],
];

export const edges = [
  [1, 7], [7, 8], [8, 9], [9, 10], [10, 0], [10, 11], [0, 11], [11, 6],
  [6, 15], [15, 16], [16, 4], [16, 5], [5, 17], [17, 9], [17, 15], [0, 12],
  [12, 13], [13, 14], [14, 4], [13, 3], [12, 19], [19, 3], [0, 18], [18, 2],
  [2, 22], [22, 19], [7, 21], [21, 20], [20, 2], [21, 18], [3, 23], [23, 14],
  [14, 24], [24, 4], [25, 8], [25, 5], [6, 12],
];

export const tiers = [
  {"kind": "ride", "seats": 4, "base": 17, "perKm": 7, "perMinute": 1, "id": "eco", "name": "Economy"},
  {"kind": "ride", "seats": 4, "base": 25, "perKm": 9, "perMinute": 1, "id": "comfort", "name": "Comfort"},
  {"kind": "ride", "seats": 6, "base": 34, "perKm": 11, "perMinute": 2, "id": "xl", "name": "XL"},
  {"kind": "ride", "seats": 3, "base": 7, "perKm": 4, "perMinute": 0, "id": "tuktuk", "name": "Tuk-tuk"},
  {"kind": "ride", "seats": 1, "base": 5, "perKm": 3, "perMinute": 1, "id": "moto", "name": "Motorcycle"},
  {"kind": "delivery", "seats": 0, "base": 20, "perKm": 6, "perMinute": 1, "id": "delivery", "name": "Parcel delivery"},
];
