export const typographyStructure = {
  categories: [
    { name: "Display", items: [{ id: "D", label: "Display" }] },
    { name: "Heading", items: [
      { id: "H1", label: "Heading 1" },
      { id: "H2", label: "Heading 2" },
      { id: "H3", label: "Heading 3" },
      { id: "H4", label: "Heading 4" },
      { id: "H5", label: "Heading 5" },
    ]},
    { name: "Subheading", items: [
      { id: "SH1", label: "Subheading 1" },
      { id: "SH2", label: "Subheading 2" },
      { id: "SH3", label: "Subheading 3" },
      { id: "SH4", label: "Subheading 4" },
    ]},
    { name: "Paragraph", items: [{ id: "P", label: "Paragraph" }] },
    { name: "Caption", items: [
      { id: "C1", label: "Caption 1" },
      { id: "C2", label: "Caption 2" },
    ]},
    { name: "Button", items: [
      { id: "B1", label: "Button 1" },
      { id: "B2", label: "Button 2" },
      { id: "B3", label: "Button 3" },
    ]}
  ]
};

export type ActiveTypographySelection = {
  id: string;
  label: string;
  device: "Desktop" | "Mobile";
  size: "Small" | "Medium" | "Large";
};

type StyleInfo = {
  fontSize: string;
  lineHeight: string;
  fontWeight: string;
  tailwindClass: string;
  fontFamilyClass: string;
};

// Dữ liệu cố định (Hardcoded constants). Designer có thể sửa trực tiếp ở đây.
export const typographyStyles: Record<string, Record<string, Record<string, StyleInfo>>> = {
  Desktop: {
    Small: {
      D: { fontSize: "220px", lineHeight: "1.2", fontWeight: "700", tailwindClass: "text-display-d", fontFamilyClass: "font-family-display" },
      H1: { fontSize: "80px", lineHeight: "1.2", fontWeight: "700", tailwindClass: "text-heading-h1", fontFamilyClass: "font-family-heading" },
      H2: { fontSize: "65px", lineHeight: "1.2", fontWeight: "700", tailwindClass: "text-heading-h2", fontFamilyClass: "font-family-heading" },
      H3: { fontSize: "54px", lineHeight: "1.2", fontWeight: "700", tailwindClass: "text-heading-h3", fontFamilyClass: "font-family-heading" },
      H4: { fontSize: "42px", lineHeight: "1.2", fontWeight: "700", tailwindClass: "text-heading-h4", fontFamilyClass: "font-family-heading" },
      H5: { fontSize: "30px", lineHeight: "1.2", fontWeight: "700", tailwindClass: "text-heading-h5", fontFamilyClass: "font-family-heading" },
      SH1: { fontSize: "26px", lineHeight: "1.2", fontWeight: "600", tailwindClass: "text-subheading-sh1", fontFamilyClass: "font-family-sub-heading" },
      SH2: { fontSize: "22px", lineHeight: "1.2", fontWeight: "600", tailwindClass: "text-subheading-sh2", fontFamilyClass: "font-family-sub-heading" },
      SH3: { fontSize: "18px", lineHeight: "1.2", fontWeight: "600", tailwindClass: "text-subheading-sh3", fontFamilyClass: "font-family-sub-heading" },
      SH4: { fontSize: "16px", lineHeight: "1.2", fontWeight: "600", tailwindClass: "text-subheading-sh4", fontFamilyClass: "font-family-sub-heading" },
      P: { fontSize: "16px", lineHeight: "1.5", fontWeight: "400", tailwindClass: "text-paragraph-p", fontFamilyClass: "font-family-paragraph" },
      C1: { fontSize: "14px", lineHeight: "1.5", fontWeight: "500", tailwindClass: "text-caption-c1", fontFamilyClass: "font-family-caption" },
      C2: { fontSize: "12px", lineHeight: "1.5", fontWeight: "500", tailwindClass: "text-caption-c2", fontFamilyClass: "font-family-caption" },
      B1: { fontSize: "18px", lineHeight: "1.2", fontWeight: "700", tailwindClass: "text-button-b1", fontFamilyClass: "font-family-button" },
      B2: { fontSize: "14px", lineHeight: "1.2", fontWeight: "700", tailwindClass: "text-button-b2", fontFamilyClass: "font-family-button" },
      B3: { fontSize: "12px", lineHeight: "1.2", fontWeight: "700", tailwindClass: "text-button-b3", fontFamilyClass: "font-family-button" },
    },
    Medium: {
      D: { fontSize: "220px", lineHeight: "1.2", fontWeight: "700", tailwindClass: "text-display-d", fontFamilyClass: "font-family-display" },
      H1: { fontSize: "80px", lineHeight: "1.2", fontWeight: "700", tailwindClass: "text-heading-h1", fontFamilyClass: "font-family-heading" },
      H2: { fontSize: "65px", lineHeight: "1.2", fontWeight: "700", tailwindClass: "text-heading-h2", fontFamilyClass: "font-family-heading" },
      H3: { fontSize: "54px", lineHeight: "1.2", fontWeight: "700", tailwindClass: "text-heading-h3", fontFamilyClass: "font-family-heading" },
      H4: { fontSize: "42px", lineHeight: "1.2", fontWeight: "700", tailwindClass: "text-heading-h4", fontFamilyClass: "font-family-heading" },
      H5: { fontSize: "30px", lineHeight: "1.2", fontWeight: "700", tailwindClass: "text-heading-h5", fontFamilyClass: "font-family-heading" },
      SH1: { fontSize: "26px", lineHeight: "1.2", fontWeight: "600", tailwindClass: "text-subheading-sh1", fontFamilyClass: "font-family-sub-heading" },
      SH2: { fontSize: "22px", lineHeight: "1.2", fontWeight: "600", tailwindClass: "text-subheading-sh2", fontFamilyClass: "font-family-sub-heading" },
      SH3: { fontSize: "18px", lineHeight: "1.2", fontWeight: "600", tailwindClass: "text-subheading-sh3", fontFamilyClass: "font-family-sub-heading" },
      SH4: { fontSize: "16px", lineHeight: "1.2", fontWeight: "600", tailwindClass: "text-subheading-sh4", fontFamilyClass: "font-family-sub-heading" },
      P: { fontSize: "16px", lineHeight: "1.5", fontWeight: "400", tailwindClass: "text-paragraph-p", fontFamilyClass: "font-family-paragraph" },
      C1: { fontSize: "14px", lineHeight: "1.5", fontWeight: "500", tailwindClass: "text-caption-c1", fontFamilyClass: "font-family-caption" },
      C2: { fontSize: "12px", lineHeight: "1.5", fontWeight: "500", tailwindClass: "text-caption-c2", fontFamilyClass: "font-family-caption" },
      B1: { fontSize: "18px", lineHeight: "1.2", fontWeight: "700", tailwindClass: "text-button-b1", fontFamilyClass: "font-family-button" },
      B2: { fontSize: "14px", lineHeight: "1.2", fontWeight: "700", tailwindClass: "text-button-b2", fontFamilyClass: "font-family-button" },
      B3: { fontSize: "12px", lineHeight: "1.2", fontWeight: "700", tailwindClass: "text-button-b3", fontFamilyClass: "font-family-button" },
    },
    Large: {
      D: { fontSize: "220px", lineHeight: "1.2", fontWeight: "700", tailwindClass: "text-display-d", fontFamilyClass: "font-family-display" },
      H1: { fontSize: "80px", lineHeight: "1.2", fontWeight: "700", tailwindClass: "text-heading-h1", fontFamilyClass: "font-family-heading" },
      H2: { fontSize: "65px", lineHeight: "1.2", fontWeight: "700", tailwindClass: "text-heading-h2", fontFamilyClass: "font-family-heading" },
      H3: { fontSize: "54px", lineHeight: "1.2", fontWeight: "700", tailwindClass: "text-heading-h3", fontFamilyClass: "font-family-heading" },
      H4: { fontSize: "42px", lineHeight: "1.2", fontWeight: "700", tailwindClass: "text-heading-h4", fontFamilyClass: "font-family-heading" },
      H5: { fontSize: "30px", lineHeight: "1.2", fontWeight: "700", tailwindClass: "text-heading-h5", fontFamilyClass: "font-family-heading" },
      SH1: { fontSize: "26px", lineHeight: "1.2", fontWeight: "600", tailwindClass: "text-subheading-sh1", fontFamilyClass: "font-family-sub-heading" },
      SH2: { fontSize: "22px", lineHeight: "1.2", fontWeight: "600", tailwindClass: "text-subheading-sh2", fontFamilyClass: "font-family-sub-heading" },
      SH3: { fontSize: "18px", lineHeight: "1.2", fontWeight: "600", tailwindClass: "text-subheading-sh3", fontFamilyClass: "font-family-sub-heading" },
      SH4: { fontSize: "16px", lineHeight: "1.2", fontWeight: "600", tailwindClass: "text-subheading-sh4", fontFamilyClass: "font-family-sub-heading" },
      P: { fontSize: "16px", lineHeight: "1.5", fontWeight: "400", tailwindClass: "text-paragraph-p", fontFamilyClass: "font-family-paragraph" },
      C1: { fontSize: "14px", lineHeight: "1.5", fontWeight: "500", tailwindClass: "text-caption-c1", fontFamilyClass: "font-family-caption" },
      C2: { fontSize: "12px", lineHeight: "1.5", fontWeight: "500", tailwindClass: "text-caption-c2", fontFamilyClass: "font-family-caption" },
      B1: { fontSize: "18px", lineHeight: "1.2", fontWeight: "700", tailwindClass: "text-button-b1", fontFamilyClass: "font-family-button" },
      B2: { fontSize: "14px", lineHeight: "1.2", fontWeight: "700", tailwindClass: "text-button-b2", fontFamilyClass: "font-family-button" },
      B3: { fontSize: "12px", lineHeight: "1.2", fontWeight: "700", tailwindClass: "text-button-b3", fontFamilyClass: "font-family-button" },
    }
  },
  Mobile: {
    Small: {
      D: { fontSize: "120px", lineHeight: "1.2", fontWeight: "700", tailwindClass: "text-display-d", fontFamilyClass: "font-family-display" },
      H1: { fontSize: "48px", lineHeight: "1.2", fontWeight: "700", tailwindClass: "text-heading-h1", fontFamilyClass: "font-family-heading" },
      H2: { fontSize: "40px", lineHeight: "1.2", fontWeight: "700", tailwindClass: "text-heading-h2", fontFamilyClass: "font-family-heading" },
      H3: { fontSize: "32px", lineHeight: "1.2", fontWeight: "700", tailwindClass: "text-heading-h3", fontFamilyClass: "font-family-heading" },
      H4: { fontSize: "28px", lineHeight: "1.2", fontWeight: "700", tailwindClass: "text-heading-h4", fontFamilyClass: "font-family-heading" },
      H5: { fontSize: "24px", lineHeight: "1.2", fontWeight: "700", tailwindClass: "text-heading-h5", fontFamilyClass: "font-family-heading" },
      SH1: { fontSize: "20px", lineHeight: "1.2", fontWeight: "600", tailwindClass: "text-subheading-sh1", fontFamilyClass: "font-family-sub-heading" },
      SH2: { fontSize: "18px", lineHeight: "1.2", fontWeight: "600", tailwindClass: "text-subheading-sh2", fontFamilyClass: "font-family-sub-heading" },
      SH3: { fontSize: "16px", lineHeight: "1.2", fontWeight: "600", tailwindClass: "text-subheading-sh3", fontFamilyClass: "font-family-sub-heading" },
      SH4: { fontSize: "14px", lineHeight: "1.2", fontWeight: "600", tailwindClass: "text-subheading-sh4", fontFamilyClass: "font-family-sub-heading" },
      P: { fontSize: "14px", lineHeight: "1.5", fontWeight: "400", tailwindClass: "text-paragraph-p", fontFamilyClass: "font-family-paragraph" },
      C1: { fontSize: "12px", lineHeight: "1.5", fontWeight: "500", tailwindClass: "text-caption-c1", fontFamilyClass: "font-family-caption" },
      C2: { fontSize: "11px", lineHeight: "1.5", fontWeight: "500", tailwindClass: "text-caption-c2", fontFamilyClass: "font-family-caption" },
      B1: { fontSize: "14px", lineHeight: "1.2", fontWeight: "700", tailwindClass: "text-button-b1", fontFamilyClass: "font-family-button" },
      B2: { fontSize: "16px", lineHeight: "1.2", fontWeight: "700", tailwindClass: "text-button-b2", fontFamilyClass: "font-family-button" },
      B3: { fontSize: "12px", lineHeight: "1.2", fontWeight: "700", tailwindClass: "text-button-b3", fontFamilyClass: "font-family-button" },
    },
    Medium: {
      D: { fontSize: "120px", lineHeight: "1.2", fontWeight: "700", tailwindClass: "text-display-d", fontFamilyClass: "font-family-display" },
      H1: { fontSize: "48px", lineHeight: "1.2", fontWeight: "700", tailwindClass: "text-heading-h1", fontFamilyClass: "font-family-heading" },
      H2: { fontSize: "40px", lineHeight: "1.2", fontWeight: "700", tailwindClass: "text-heading-h2", fontFamilyClass: "font-family-heading" },
      H3: { fontSize: "32px", lineHeight: "1.2", fontWeight: "700", tailwindClass: "text-heading-h3", fontFamilyClass: "font-family-heading" },
      H4: { fontSize: "28px", lineHeight: "1.2", fontWeight: "700", tailwindClass: "text-heading-h4", fontFamilyClass: "font-family-heading" },
      H5: { fontSize: "24px", lineHeight: "1.2", fontWeight: "700", tailwindClass: "text-heading-h5", fontFamilyClass: "font-family-heading" },
      SH1: { fontSize: "20px", lineHeight: "1.2", fontWeight: "600", tailwindClass: "text-subheading-sh1", fontFamilyClass: "font-family-sub-heading" },
      SH2: { fontSize: "18px", lineHeight: "1.2", fontWeight: "600", tailwindClass: "text-subheading-sh2", fontFamilyClass: "font-family-sub-heading" },
      SH3: { fontSize: "16px", lineHeight: "1.2", fontWeight: "600", tailwindClass: "text-subheading-sh3", fontFamilyClass: "font-family-sub-heading" },
      SH4: { fontSize: "14px", lineHeight: "1.2", fontWeight: "600", tailwindClass: "text-subheading-sh4", fontFamilyClass: "font-family-sub-heading" },
      P: { fontSize: "14px", lineHeight: "1.5", fontWeight: "400", tailwindClass: "text-paragraph-p", fontFamilyClass: "font-family-paragraph" },
      C1: { fontSize: "12px", lineHeight: "1.5", fontWeight: "500", tailwindClass: "text-caption-c1", fontFamilyClass: "font-family-caption" },
      C2: { fontSize: "11px", lineHeight: "1.5", fontWeight: "500", tailwindClass: "text-caption-c2", fontFamilyClass: "font-family-caption" },
      B1: { fontSize: "14px", lineHeight: "1.2", fontWeight: "700", tailwindClass: "text-button-b1", fontFamilyClass: "font-family-button" },
      B2: { fontSize: "16px", lineHeight: "1.2", fontWeight: "700", tailwindClass: "text-button-b2", fontFamilyClass: "font-family-button" },
      B3: { fontSize: "12px", lineHeight: "1.2", fontWeight: "700", tailwindClass: "text-button-b3", fontFamilyClass: "font-family-button" },
    },
    Large: {
      D: { fontSize: "120px", lineHeight: "1.2", fontWeight: "700", tailwindClass: "text-display-d", fontFamilyClass: "font-family-display" },
      H1: { fontSize: "48px", lineHeight: "1.2", fontWeight: "700", tailwindClass: "text-heading-h1", fontFamilyClass: "font-family-heading" },
      H2: { fontSize: "40px", lineHeight: "1.2", fontWeight: "700", tailwindClass: "text-heading-h2", fontFamilyClass: "font-family-heading" },
      H3: { fontSize: "32px", lineHeight: "1.2", fontWeight: "700", tailwindClass: "text-heading-h3", fontFamilyClass: "font-family-heading" },
      H4: { fontSize: "28px", lineHeight: "1.2", fontWeight: "700", tailwindClass: "text-heading-h4", fontFamilyClass: "font-family-heading" },
      H5: { fontSize: "24px", lineHeight: "1.2", fontWeight: "700", tailwindClass: "text-heading-h5", fontFamilyClass: "font-family-heading" },
      SH1: { fontSize: "20px", lineHeight: "1.2", fontWeight: "600", tailwindClass: "text-subheading-sh1", fontFamilyClass: "font-family-sub-heading" },
      SH2: { fontSize: "18px", lineHeight: "1.2", fontWeight: "600", tailwindClass: "text-subheading-sh2", fontFamilyClass: "font-family-sub-heading" },
      SH3: { fontSize: "16px", lineHeight: "1.2", fontWeight: "600", tailwindClass: "text-subheading-sh3", fontFamilyClass: "font-family-sub-heading" },
      SH4: { fontSize: "14px", lineHeight: "1.2", fontWeight: "600", tailwindClass: "text-subheading-sh4", fontFamilyClass: "font-family-sub-heading" },
      P: { fontSize: "14px", lineHeight: "1.5", fontWeight: "400", tailwindClass: "text-paragraph-p", fontFamilyClass: "font-family-paragraph" },
      C1: { fontSize: "12px", lineHeight: "1.5", fontWeight: "500", tailwindClass: "text-caption-c1", fontFamilyClass: "font-family-caption" },
      C2: { fontSize: "11px", lineHeight: "1.5", fontWeight: "500", tailwindClass: "text-caption-c2", fontFamilyClass: "font-family-caption" },
      B1: { fontSize: "14px", lineHeight: "1.2", fontWeight: "700", tailwindClass: "text-button-b1", fontFamilyClass: "font-family-button" },
      B2: { fontSize: "16px", lineHeight: "1.2", fontWeight: "700", tailwindClass: "text-button-b2", fontFamilyClass: "font-family-button" },
      B3: { fontSize: "12px", lineHeight: "1.2", fontWeight: "700", tailwindClass: "text-button-b3", fontFamilyClass: "font-family-button" },
    }
  }
};
