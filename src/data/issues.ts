export type Issue = {
  id: string;
  title: string;
  cover?: string;
  pdf: {
    ar: string;
    en: string;
  };
};

export const issues: Issue[] = [
  {
    id: "01",
    title: "Architectural Tour – Issue 01",
    pdf: {
      ar: "/pdfs/ar/arch-tour-01-ar.pdf",
      en: "/pdfs/en/arch-tour-01-en.pdf",
    },
  },
  {
    id: "02",
    title: "Architectural Tour – Issue 02",
    pdf: {
      ar: "/pdfs/ar/arch-tour-02-ar.pdf",
      en: "/pdfs/en/arch-tour-02-en.pdf",
    },
  },
];
