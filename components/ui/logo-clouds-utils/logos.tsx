const LOGO_FILES = [
  "7 ACES.png",
  "AMG_logo.svg.png",
  "Auto Hangar.png",
  "Bharti Jewellers.png",
  "CREATIVE EYE.png",
  "Central Star.png",
  "Connplex Cinema.png",
  "Dove_logo.png",
  "Earthy Staples.png",
  "Just In Time.png",
  "Karishma Sarees & Suits.png",
  "Khelo Fantasy Live.png",
  "PORTA FINESTRA.png",
  "Prime Nuts.png",
  "SWIGGY.png",
  "Sunsilk_(2022).png",
  "Tresemme_new_logo.png",
  "VIOPATCH.png",
  "VIP.png",
  "asmita texpa.png",
  "banzac.png",
  "bharat vedica.png",
  "biluma-logo.png",
  "fine color jwellers.png",
  "great white.png",
  "huntsman.png",
  "kolkatta rolls_.png",
  "olivia.png",
  "versatile retailers.png",
  "Sharpsell.png",
  "acelabs.png",
];

const DISPLAY_NAMES: Record<string, string> = {
  "7 ACES.png": "7 Aces",
  "AMG_logo.svg.png": "AMG",
  "Dove_logo.png": "Dove",
  "Sharpsell.png": "Sharpsell.ai",
  "Sunsilk_(2022).png": "Sunsilk",
  "Tresemme_new_logo.png": "TRESemmé",
  "acelabs.png": "Acelabs",
  "biluma-logo.png": "Biluma",
  "fine color jwellers.png": "Fine Color Jewellers",
  "kolkatta rolls_.png": "Kolkatta Rolls",
};

function displayName(filename: string) {
  return (
    DISPLAY_NAMES[filename] ??
    filename
      .replace(/\.(svg\.)?png$/i, "")
      .replace(/[-_]+/g, " ")
      .replace(/\s+/g, " ")
      .trim()
      .replace(/\b\w/g, (letter) => letter.toUpperCase())
  );
}

export const LOGOS = LOGO_FILES.map((filename) => ({
  name: displayName(filename),
  src: `/logos/${encodeURIComponent(filename)}`,
}));
