import upperLeft from './8a0187bf-984e-4585-8880-68bb6a577512.png';
import upperCenter from './5212fe12-7799-4a88-97eb-efb58514a118.png';
import upperRight from './b73eb36a-a3db-4e6e-9f7a-f5653d299ea1.webp';
import middleLeft from './44d242b4-aee2-4281-a3e4-890fe6aaf33a.webp';
import center from './d2fd0415-3f10-427e-9917-9a95b49ab3ad.webp';
import middleRight from './ec9309d6-3f6a-4cc4-a1a2-6720f28ec8af.webp';
import lowerLeft from './9d3a5cda-490b-4638-9892-81f87f9791e5.webp';
import lowerCenter from './9e907f72-df3b-4cff-878a-b1dbeff7823f.webp';
import lowerRight from './9297d515-6302-4803-9100-2a8bbff809b3.webp';

// 3x3 grid, row by row: the face looks toward that side of the screen.
const directionalPortraits = [
  { direction: 'upper-left', src: upperLeft },
  { direction: 'upper-center', src: upperCenter },
  { direction: 'upper-right', src: upperRight },
  { direction: 'middle-left', src: middleLeft },
  { direction: 'center', src: center },
  { direction: 'middle-right', src: middleRight },
  { direction: 'lower-left', src: lowerLeft },
  { direction: 'lower-center', src: lowerCenter },
  { direction: 'lower-right', src: lowerRight },
];

export default directionalPortraits;
