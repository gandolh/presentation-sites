export interface Service {
  title: string;
  description: string;
  icon: "catering" | "music" | "decor";
}

export const services: Service[] = [
  {
    title: "Catering & servire",
    description:
      "Punem la punct meniul și servirea împreună cu firme de catering din zonă, de la mese festive la mese mai sobre. Tu alegi, noi coordonăm logistica în cort.",
    icon: "catering",
  },
  {
    title: "Muzică & DJ",
    description:
      "Recomandăm și coordonăm formații sau DJ locali, potriviți tonului evenimentului tău. Sonorizarea se montează din timp, înainte de sosirea invitaților.",
    icon: "music",
  },
  {
    title: "Decor & aranjamente",
    description:
      "Decoruri și aranjamente florale prin parteneri locali, adaptate temei și anotimpului. Cortul rămâne o bază neutră peste care se construiește atmosfera dorită.",
    icon: "decor",
  },
];
