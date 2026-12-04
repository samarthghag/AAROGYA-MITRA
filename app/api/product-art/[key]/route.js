import { readProductArt } from '../../../../lib/store.mjs';
import { starterPhotos } from '../../../../lib/starter.mjs';

export const runtime = 'nodejs';

export async function GET(_request, { params }) {
  const { key } = await params;
  if (!Object.hasOwn(starterPhotos,key)) return new Response(null, { status:404 });
  try {
    const { bytes, storage } = await readProductArt(key,starterPhotos[key]);
    return new Response(bytes, { headers:{
      'Content-Type':'image/webp',
      'Cache-Control':'public, max-age=86400',
      'X-Aarogya-Storage':storage,
    } });
  } catch {
    return new Response(null, { status:503 });
  }
}
