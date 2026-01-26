import { Memorial } from '@/types/memorial';

export const seedMemorials: Memorial[] = [
  {
    id: '1',
    url: 'https://vine.co',
    name: 'Vine',
    epitaph: 'Six seconds of pure joy. You made us laugh, you made us cry, you made us do it in six seconds.',
    category: 'apps',
    born: '2012',
    died: '2017',
    submittedAt: '2026-01-26T00:00:00Z',
    waybackUrl: 'https://web.archive.org/web/20170117000000*/vine.co',
    upvotes: 1247,
  },
  {
    id: '2',
    url: 'https://www.google.com/reader',
    name: 'Google Reader',
    epitaph: 'You organized our chaos. The RSS king that deserved a throne, not a grave.',
    category: 'services',
    born: '2005',
    died: '2013',
    submittedAt: '2026-01-26T00:00:00Z',
    waybackUrl: 'https://web.archive.org/web/2013*/google.com/reader',
    upvotes: 2103,
  },
  {
    id: '3',
    url: 'https://geocities.com',
    name: 'GeoCities',
    epitaph: 'The first home for millions of dreams. Under construction forever now.',
    category: 'websites',
    born: '1994',
    died: '2009',
    submittedAt: '2026-01-26T00:00:00Z',
    waybackUrl: 'https://web.archive.org/web/2009*/geocities.com',
    upvotes: 3421,
  },
  {
    id: '4',
    url: 'https://www.myspace.com',
    name: 'MySpace (Original)',
    epitaph: 'Thanks for the add. You were our Top 8 before algorithms chose for us.',
    category: 'websites',
    born: '2003',
    died: '2013',
    submittedAt: '2026-01-26T00:00:00Z',
    waybackUrl: 'https://web.archive.org/web/2008*/myspace.com',
    upvotes: 1876,
  },
  {
    id: '5',
    url: 'https://www.digg.com',
    name: 'Digg (v3)',
    epitaph: 'You showed us how to share the internet, then shared yourself into oblivion.',
    category: 'websites',
    born: '2004',
    died: '2010',
    submittedAt: '2026-01-26T00:00:00Z',
    waybackUrl: 'https://web.archive.org/web/2010*/digg.com',
    upvotes: 892,
  },
  {
    id: '6',
    url: 'https://www.stumbleupon.com',
    name: 'StumbleUpon',
    epitaph: 'You led us to corners of the web we never knew existed. We stumbled upon magic.',
    category: 'services',
    born: '2001',
    died: '2018',
    submittedAt: '2026-01-26T00:00:00Z',
    waybackUrl: 'https://web.archive.org/web/2018*/stumbleupon.com',
    upvotes: 1654,
  },
  {
    id: '7',
    url: 'https://www.del.icio.us',
    name: 'Delicious',
    epitaph: 'You tagged our bookmarks before tagging was cool. Stack overflow inherited your spirit.',
    category: 'services',
    born: '2003',
    died: '2017',
    submittedAt: '2026-01-26T00:00:00Z',
    waybackUrl: 'https://web.archive.org/web/2017*/del.icio.us',
    upvotes: 743,
  },
  {
    id: '8',
    url: 'https://www.winamp.com',
    name: 'Winamp',
    epitaph: 'It really whipped the llama\'s ass. The skins, the visualizations, the memories.',
    category: 'apps',
    born: '1997',
    died: '2013',
    submittedAt: '2026-01-26T00:00:00Z',
    waybackUrl: 'https://web.archive.org/web/2013*/winamp.com',
    upvotes: 2341,
  },
  {
    id: '9',
    url: 'https://www.altavista.com',
    name: 'AltaVista',
    epitaph: 'Before Google, there was you. The search engine that searched first.',
    category: 'services',
    born: '1995',
    died: '2013',
    submittedAt: '2026-01-26T00:00:00Z',
    waybackUrl: 'https://web.archive.org/web/2013*/altavista.com',
    upvotes: 1432,
  },
  {
    id: '10',
    url: 'https://www.askjeeves.com',
    name: 'Ask Jeeves',
    epitaph: 'The butler who answered our questions. Jeeves has retired to the great manor in the sky.',
    category: 'services',
    born: '1996',
    died: '2006',
    submittedAt: '2026-01-26T00:00:00Z',
    waybackUrl: 'https://web.archive.org/web/2006*/askjeeves.com',
    upvotes: 987,
  },
  {
    id: '11',
    url: 'https://www.aol.com/aim',
    name: 'AOL Instant Messenger',
    epitaph: 'Door opening sound. Door closing sound. The away message that never came back.',
    category: 'apps',
    born: '1997',
    died: '2017',
    submittedAt: '2026-01-26T00:00:00Z',
    waybackUrl: 'https://web.archive.org/web/2017*/aim.com',
    upvotes: 2876,
  },
  {
    id: '12',
    url: 'https://freenode.net',
    name: 'Freenode IRC',
    epitaph: 'Where open source was born and hackers convened. #RIP',
    category: 'forums',
    born: '1998',
    died: '2021',
    submittedAt: '2026-01-26T00:00:00Z',
    waybackUrl: 'https://web.archive.org/web/2021*/freenode.net',
    upvotes: 1123,
  },
];

// In a real app, this would be a database
let memorials = [...seedMemorials];

export function getMemorials(): Memorial[] {
  return memorials.sort((a, b) => b.upvotes - a.upvotes);
}

export function addMemorial(memorial: Omit<Memorial, 'id' | 'submittedAt' | 'upvotes'>): Memorial {
  const newMemorial: Memorial = {
    ...memorial,
    id: Date.now().toString(),
    submittedAt: new Date().toISOString(),
    upvotes: 0,
  };
  memorials.push(newMemorial);
  return newMemorial;
}

export function upvoteMemorial(id: string): Memorial | null {
  const memorial = memorials.find(m => m.id === id);
  if (memorial) {
    memorial.upvotes++;
    return memorial;
  }
  return null;
}
