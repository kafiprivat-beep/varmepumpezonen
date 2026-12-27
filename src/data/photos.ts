// Fotos fra Wikimedia Commons. Hver fil har fri licens og skal krediteres synligt.
export const PHOTOS: Record<string, { alt: string; author: string; license: string; licenseUrl: string }> = {
  "Air_Source_Heat_Pump_-_Vailliant_aroTherm_Plus_on_a_terraced_house.jpg": {
    alt: "Udedel til en luft-til-vand varmepumpe ved et rækkehus i England",
    author: "Southend-on-Sea Borough Council",
    license: "CC0",
    licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
  },
  "Heat_pump_on_a_wall.jpg": {
    alt: "Indedel til en luft-til-luft varmepumpe på en væg",
    author: "Alexarje",
    license: "CC BY 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
  },
  "Carrier_Outdoor_Split_Air_Conditioner_Heat_Pump_System_(55005181522).jpg": {
    alt: "Udedel til et split-anlæg i et havebed",
    author: "Tony Webster",
    license: "CC BY 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
  },
  "Ecodan_outdoor_unit_in_the_snow.jpg": {
    alt: "Udedel til en luft-til-vand varmepumpe i snevejr",
    author: "PeterEastern",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
  },
  "Outdoor_air_conditioner_unit_installed_in_residential_garden_space.jpg": {
    alt: "Udedel til et split-anlæg ved en stenvæg",
    author: "Shixart1985",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
  },
};

export const photoSrc = (file: string, width = 1200) =>
  `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(file)}?width=${width}`;

export function creditHtml(file: string): string {
  const p = PHOTOS[file];
  return `Foto: <a href="https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file)}" target="_blank" rel="noopener">${p.author}, Wikimedia Commons</a>, <a href="${p.licenseUrl}" target="_blank" rel="noopener">${p.license}</a>.`;
}
