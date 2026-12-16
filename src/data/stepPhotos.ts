/**
 * How many step photos exist for a recipe, in order.
 * A step at index i (0-based) has a photo when i < this count.
 * Files live at public/steps/<id>/<n>.webp with n starting at 1.
 * Technique cards live at public/steps/techniques/<id>.webp.
 */
export const STEP_PHOTOS: Record<string, number> = {
  chxmuffins: 5,
  keemapara: 5,
  chxhash: 4,
  congee: 5,
  omrolls: 5,
  chxapple: 5,
  nuggets: 5,
  butter: 5,
  curry: 6,
  soup: 5,
  pasta: 5,
  pesto: 5,
  tacos: 4,
  khichdi: 5,
  palak: 5,
  curdrice: 5,
  meatballs: 5,
  salmon: 3,
  quinoa: 4,
  risotto: 3,
  pancakes: 5,
  oatcups: 4,
  eggmuffins: 4,
  ragidosa: 5,
  upma: 6,
  chilla: 5,
  riceballs: 3,
  patties: 4,
  tots: 4,
  fritters: 4,
  tikki: 4,
  ragimuffins: 4,
  bark: 3,
  popsicles: 3,
  berrtoast: 5,
  oatcakes: 5,
  eggstrips: 4,
  frittata: 5,
  miniidli: 5,
  salcakes: 5,
  eggrice: 4,
  pinwheels: 5,
  beanpasta: 5,
  quesadilla: 4,
  oatbars: 4,
};

export function stepPhotoPath(recipeId: string, index: number): string | undefined {
  const count = STEP_PHOTOS[recipeId] ?? 0;
  if (index < 0 || index >= count) return undefined;
  return `/steps/${recipeId}/${index + 1}.webp`;
}

export function techniquePhotoPath(techniqueId: string): string {
  return `/steps/techniques/${techniqueId}.webp`;
}
