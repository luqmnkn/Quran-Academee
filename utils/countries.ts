import countries from 'world-countries';

export interface Country {
  name: string;
  code: string;
  dial: string;
  flag: string;
}

interface WorldCountryRaw {
  name: { common: string };
  cca2: string;
  flag: string;
  idd?: {
    root?: string;
    suffixes?: string[];
  };
}

function resolveDialCode(idd?: WorldCountryRaw['idd']): string {
  const root = idd?.root || '';
  const suffixes = idd?.suffixes || [];

  if (!root) return '+1';

  // Multi-suffix territories (e.g. US +1 + 380 area codes, CA +1 + 62 area codes, RU/KZ +7)
  // use the root code directly unless all suffixes share a specific country prefix.
  let dial = root;
  if (suffixes.length === 1) {
    dial = `${root}${suffixes[0]}`;
  } else if (root === '+2' && suffixes.some((s) => s.startsWith('12'))) {
    dial = '+212';
  }

  return dial.startsWith('+') ? dial : `+${dial}`;
}

export const ALL_COUNTRIES: Country[] = (countries as WorldCountryRaw[])
  .map((c) => ({
    name: c.name.common,
    code: c.cca2,
    dial: resolveDialCode(c.idd),
    flag: c.flag,
  }))
  .sort((a, b) => a.name.localeCompare(b.name));
