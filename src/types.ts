interface CountryNames {
  common: string;
}

interface Flag {
  url_svg: string;
}

interface Capital {
  name: string;
}

export interface Country {
  names: CountryNames;
  flag: Flag;
  capitals: Capital[];
  region: string;
  population: number;
}
