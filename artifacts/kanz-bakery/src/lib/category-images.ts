import breadsImg from "@assets/generated_images/bakery/breads.jpg";
import pastriesImg from "@assets/generated_images/bakery/pastries.jpg";
import cakesImg from "@assets/generated_images/bakery/cakes.jpg";
import cookiesImg from "@assets/generated_images/bakery/cookies.jpg";
import savoryImg from "@assets/generated_images/bakery/savory.jpg";
import seasonalImg from "@assets/generated_images/bakery/seasonal.jpg";

export const categoryImages: Record<string, string> = {
  Breads: breadsImg,
  Pastries: pastriesImg,
  Cakes: cakesImg,
  Cookies: cookiesImg,
  Savory: savoryImg,
  Seasonal: seasonalImg,
};

export function getCategoryImage(categoryName: string | null | undefined): string | undefined {
  if (!categoryName) return undefined;
  return categoryImages[categoryName];
}
