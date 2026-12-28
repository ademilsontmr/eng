import type { APIRoute } from 'astro';
import { drawCard, getCards, ogPath, type Card } from '../../lib/og';

export const getStaticPaths = async () =>
  (await getCards()).map((card) => ({ params: { page: ogPath(card.path).slice(4, -4) }, props: { card } }));

export const GET: APIRoute<{ card: Card }> = async ({ props }) =>
  new Response(new Uint8Array(await drawCard(props.card)), { headers: { 'content-type': 'image/jpeg' } });
