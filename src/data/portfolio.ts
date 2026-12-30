import photo0 from '../assets/portfolio/edited-kitchen-island.webp';
import photo1 from '../assets/portfolio/edited-kitchen-white-cabinets.webp';
import photo2 from '../assets/portfolio/edited-kitchen-green-cabinets.webp';
import photo3 from '../assets/portfolio/edited-bathroom-blue.webp';
import photo4 from '../assets/portfolio/edited-bathroom-shiplap.webp';
import photo5 from '../assets/portfolio/edited-bathroom-shower.webp';
import photo6 from '../assets/portfolio/edited-interior-fireplace.webp';
import photo7 from '../assets/portfolio/edited-interior-staircase.webp';
import photo8 from '../assets/portfolio/edited-interior-living-room.webp';
import photo9 from '../assets/portfolio/edited-exterior-pergola.webp';
import photo10 from '../assets/portfolio/edited-exterior-deck.webp';
import photo11 from '../assets/portfolio/edited-exterior-greenhouse.webp';
import photo12 from '../assets/portfolio/kitchen-white-subway-tile.webp';
import photo13 from '../assets/portfolio/bathroom-soaking-tub.webp';

// Owner-supplied photographs, selected from Work Portfolio.
export const portfolio = {
  'edited-kitchen-island': { image: photo0, alt: "Kitchen with white cabinetry, dark countertops, and a central island", category: "Kitchen", source: "Edited_Kitchen/kitchen edit.jpg" },
  'edited-kitchen-white-cabinets': { image: photo1, alt: "White kitchen cabinetry with light stone countertops, a green patterned backsplash, and double ovens", category: "Kitchen", source: "Edited_Kitchen/20171121_145710.jpg.jpg" },
  'edited-kitchen-green-cabinets': { image: photo2, alt: "Kitchen with green lower cabinets, a farmhouse sink, open shelves, and a tile backsplash", category: "Kitchen", source: "Edited_Kitchen/20180621_092812.jpg" },
  'edited-bathroom-blue': { image: photo3, alt: "Bathroom with blue walls, a white vanity, and a white bathtub and shower surround", category: "Bathrooms", source: "Edited_Bathroom/20240804_175112.jpg" },
  'edited-bathroom-shiplap': { image: photo4, alt: "Bathroom with pale blue shiplap, a wood vanity and vessel sink, and a glass shower", category: "Bathrooms", source: "Edited_Bathroom/20170803_162526.jpg" },
  'edited-bathroom-shower': { image: photo5, alt: "Glass-enclosed tiled shower with a mosaic accent border and a handheld showerhead", category: "Bathrooms", source: "Edited_Bathroom/FB_IMG_1449344810457.jpg" },
  'kitchen-white-subway-tile': { image: photo12, alt: "White kitchen cabinets with a subway tile backsplash, a long countertop, and dark wood-look flooring", category: "Kitchen", source: "Kitchen/20191031_171149.jpg" },
  'bathroom-soaking-tub': { image: photo13, alt: "White bathtub set in a tiled surround with a mosaic border and a handheld faucet", category: "Bathrooms", source: "Bathrrom/20171206_163236.jpg" },
  'edited-interior-fireplace': { image: photo6, alt: "Brick fireplace with white paneling, built-in cabinets, and wood shelves", category: "Interior", source: "Edited_Interior/20231219_151255.jpg" },
  'edited-interior-staircase': { image: photo7, alt: "Stair landing with wood handrail and horizontal cable railing", category: "Interior", source: "Edited_Interior/20190529_154226.jpg" },
  'edited-interior-living-room': { image: photo8, alt: "Open living space with wood-look flooring and recessed lighting", category: "Interior", source: "Edited_Interior/20251028_113623.jpg" },
  'edited-exterior-pergola': { image: photo9, alt: "Wood deck and pergola beside a brick home", category: "Exterior", source: "Edited_Exterior/20201120_172526.jpg" },
  'edited-exterior-deck': { image: photo10, alt: "Finished wood deck and railing overlooking a lawn", category: "Exterior", source: "Edited_Exterior/20211021_085816.jpg" },
  'edited-exterior-greenhouse': { image: photo11, alt: "Glass greenhouse with a black frame on a raised foundation", category: "Exterior", source: "Edited_Exterior/20160707_141429.jpg" },
};

export const additionalWork = [
  { name: 'Interiors', photos: [portfolio['edited-interior-fireplace'], portfolio['edited-interior-staircase'], portfolio['edited-interior-living-room']] },
  { name: 'Exteriors', photos: [portfolio['edited-exterior-pergola'], portfolio['edited-exterior-deck'], portfolio['edited-exterior-greenhouse']] },
];
