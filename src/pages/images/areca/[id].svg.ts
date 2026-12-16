import type { APIRoute } from 'astro';
import { readFileSync } from 'node:fs';
import { areca, type ArecaItem } from '../../../data/areca';

export function getStaticPaths() {
  return areca.flatMap(item => [
    { params: { id: item.id }, props: { item, serving: false } },
    { params: { id: item.foodId + '-serve' }, props: { item, serving: true } },
  ]);
}

function asset(name: string) {
  return 'data:image/webp;base64,' + readFileSync(`public/images/areca/${name}.webp`, 'base64');
}

function sizeGuide(item: ArecaItem) {
  const measures = item.dimensions.replace(' cm', '').split(' × ');
  const depth = measures.pop();
  const [width, height] = measures;
  const [inches, shortSide] = item.title.match(/\d+″/g) ?? [];
  const inset = item.shape === 'rectangle' ? 100 : 0;
  const right = height ? 550 : 500;
  return `
    <title>${item.title} · ${item.dimensions}</title>
    <rect width="1000" height="1000" fill="#f1f9dc"/>
    <g fill="#214d2c" transform="translate(${right - 550} 0)">
      <text x="550" y="85" font-size="56">${inches} · ${width} cm</text>
      <g stroke="#477744" stroke-width="4" fill="none">
        <path d="M238 101v32 M862 101v32 M238 117h624" stroke-dasharray="10 6"/>
        ${height ? `<path d="M165 ${168+inset}h32 M165 ${792-inset}h32 M181 ${168+inset}v${624-2*inset}" stroke-dasharray="10 6"/>` : ''}
      </g>
      ${height ? `<text transform="translate(132 480) rotate(-90)" font-size="56">${shortSide ?? inches} · ${height} cm</text>` : ''}
      <image href="${asset(item.shape + '-top')}" x="222" y="152" width="656" height="656" style="mix-blend-mode:multiply"/>
    </g>
    ${ribbon(depth + ' cm deep')}`;
}

function ribbon(label: string) {
  return `
    <path fill="#89bd23" d="M0 808 Q240 881 540 830 T1000 834 V1000H0Z"/>
    <path fill="#397b20" d="M0 842 Q240 906 540 856 T1000 855 V1000H0Z"/>
    <g fill="white">
      <text x="58" y="946" font-size="53" text-anchor="start">Vaniga</text>
      <text x="942" y="946" font-size="50" text-anchor="end">${label}</text>
    </g>`;
}

// The same overhead view covers 40 cm across for every product. Place the hands
// behind the dish, then show just the thumbs above its left and right edges.
function servingCard(item: ArecaItem) {
  const pxPerCm = 25;
  const [length, breadth] = item.dimensions.split(' × ').map(parseFloat);
  const width = length * pxPerCm;
  const height = (item.shape === 'rectangle' ? breadth : length) * pxPerCm;
  const left = (1000 - width) / 2;
  const right = left + width;
  const top = 417 - height / 2;
  // Fixed grip landmarks in the original 1254 px square hand artwork.
  const leftGrip = `translate(${left} 417) scale(.55) translate(-171 -790)`;
  const rightGrip = `translate(${right} 417) scale(.55) translate(-1078 -800)`;
  return `
    <title>${item.title} · Serving suggestion</title>
    <defs>
      <image id="hands" href="${asset('grip')}" width="1254" height="1254"/>
      <clipPath id="left"><rect width="627" height="1254"/></clipPath>
      <clipPath id="right"><rect x="627" width="627" height="1254"/></clipPath>
      <clipPath id="left-thumb">
        <path d="M56 440 Q230 435 191 618 C175 646 220 734 202 770 Q184 817 144 801 C101 785 84 652 56 440Z"/>
      </clipPath>
      <clipPath id="right-thumb">
        <path d="M1190 440 Q1024 430 1053 625 C1058 654 1027 739 1044 786 Q1060 825 1104 810 C1150 798 1173 625 1190 440Z"/>
      </clipPath>
      <radialGradient id="green"><stop stop-color="#def6a5"/><stop offset="1" stop-color="#b1da55"/></radialGradient>
      <filter id="shadow" x="-30%" y="-30%" width="160%" height="170%">
        <feDropShadow dx="0" dy="15" stdDeviation="14" flood-color="#392612" flood-opacity=".29"/>
      </filter>
      <filter id="contact" x="-30%" y="-30%" width="160%" height="170%">
        <feDropShadow dx="0" dy="5" stdDeviation="6" flood-color="#391b08" flood-opacity=".35"/>
      </filter>
    </defs>
    <rect width="1000" height="860" fill="url(#green)"/>
    <g filter="url(#shadow)">
      <use href="#hands" transform="${leftGrip}" clip-path="url(#left)"/>
      <use href="#hands" transform="${rightGrip}" clip-path="url(#right)"/>
    </g>
    <image href="${asset(item.foodId + '-dish')}" x="${left}" y="${top}" width="${width}" height="${height}"
      preserveAspectRatio="none" filter="url(#shadow)"/>
    <g filter="url(#contact)">
      <use href="#hands" transform="${leftGrip}" clip-path="url(#left-thumb)"/>
      <use href="#hands" transform="${rightGrip}" clip-path="url(#right-thumb)"/>
    </g>
    ${ribbon('Serving suggestion')}`;
}

export const GET: APIRoute = ({ props }) => {
  const item: ArecaItem = props.item;
  const card = props.serving ? servingCard(item) : sizeGuide(item);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="1000" viewBox="0 0 1000 1000"
    font-family="Arial, sans-serif" font-weight="bold" text-anchor="middle">${card}</svg>`;
  return new Response(svg, { headers: { 'Content-Type': 'image/svg+xml' } });
};
