export interface CatalogItem {
  name: string;
  description: string;
  specs: string;
  packaging: string;
}

export interface CatalogGroup {
  name: string;
  items: CatalogItem[];
}

export interface ProductCategory {
  number: string;
  name: string;
  description: string;
  groups: CatalogGroup[];
}

export const productCategories: ProductCategory[] = [
  {
    number: "01",
    name: "Tomato Products",
    description:
      "Paste, diced, crushed, fire-roasted, purees, and bases, plus vegetable and fruit powders, for processors, co-packers, and foodservice formulas. Ask for a spec sheet or a sample to run against your target profile.",
    groups: [
      {
        name: "Tomato paste — hot break",
        items: [
          {
            name: "Hot-Break Tomato Paste, 26-28% NTSS",
            description:
              "California-processed hot-break tomato paste, 26-28% NTSS, in 55-gallon drums and 300-gallon bins.",
            specs:
              "NTSS: 26.0 ± 1.0% NTSS / 28.0 ± 1.0% NTSS; Bostwick: ≤5.0 cm; pH: 4.30 ± 0.30; Color (USDA Score): Minimum 45.00; Finish: medium to coarse",
            packaging: "300-gallon bins; 55-gallon drums",
          },
          {
            name: "Hot-Break Tomato Paste, 29-31% NTSS",
            description:
              "California-processed hot-break tomato paste, 29-31% NTSS, in 55-gallon drums and 300-gallon bins.",
            specs:
              "NTSS: 29.0 ± 1.0% NTSS / 31.0 ± 1.0% NTSS; Bostwick: 2.0 – 7.0 cm; pH: 4.30 ± 0.30; Color (USDA Score): Minimum 45.00; Finish: fine to coarse",
            packaging: "300-gallon bins; 55-gallon drums",
          },
          {
            name: "Hot-Break Tomato Paste, Export",
            description:
              "California-processed hot-break tomato paste, export grade, in 55-gallon drums and 300-gallon bins.",
            specs:
              "Brix: 29.00 ± 1.00˚ Brix / 31.00 ± 1.00˚ Brix; Bostwick: 1.5-6.5 cm; pH: 4.30 ± 0.30; Color (a/b Ratio, BCR Tile): Minimum 1.85; Finish: fine to coarse",
            packaging: "300-gallon bins; 55-gallon drums",
          },
        ],
      },
      {
        name: "Tomato paste — cold break",
        items: [
          {
            name: "Cold-Break Tomato Paste, 29-37% NTSS",
            description:
              "California-processed cold-break tomato paste, 29-37% NTSS, in 55-gallon drums and 300-gallon bins.",
            specs:
              "NTSS: 29.0 ± 1.0% NTSS / 31.0 ± 1.0% NTSS / 36.0 ± 1.0% NTSS / 37.0 ± 1.0% NTSS; Bostwick: 4.0 – 12.0 cm; pH: 4.30 ± 0.30; Color (USDA Score): Minimum 48.00; Finish: very fine to coarse",
            packaging: "300-gallon bins; 55-gallon drums",
          },
          {
            name: "Cold-Break Tomato Paste, Export",
            description:
              "California-processed cold-break tomato paste, export grade, in 55-gallon drums and 300-gallon bins.",
            specs:
              "Brix: 29.00 ± 1.00°Brix / 36.00 ± 1.00°Brix; Bostwick: 4.0 – 12.0 cm; pH: 4.30 ± 0.30; Color (a/b Ratio, BCR Tile): Minimum 2.00; Finish: very fine to coarse",
            packaging: "300-gallon bins; 55-gallon drums",
          },
        ],
      },
      {
        name: "Concentrated crushed",
        items: [
          {
            name: "Hot-Break Concentrated Crushed Tomatoes, 26-28% NTSS",
            description:
              "California-processed hot-break concentrated crushed tomatoes, 26-28% NTSS, in 55-gallon drums and 300-gallon bins.",
            specs:
              "NTSS: 26.0 ± 1.0% NTSS / 28.0 ± 1.0% NTSS; Bostwick: ≤ 5.0 cm; pH: 4.30 ± 0.30; Color (USDA Score): Minimum 45.00; Finish: fine to coarse crush",
            packaging: "300-gallon bins; 55-gallon drums",
          },
          {
            name: "Hot-Break Concentrated Crushed Tomatoes, 31% NTSS",
            description:
              "California-processed hot-break concentrated crushed tomatoes, 31% NTSS, in 55-gallon drums and 300-gallon bins.",
            specs:
              "NTSS: 31.0 ± 1.0% NTSS; Bostwick: ≤ 5.0 cm; pH: 4.30 ± 0.30; Color (USDA Score): Minimum 45.00; Finish: fine to medium crush",
            packaging: "300-gallon bins; 55-gallon drums",
          },
        ],
      },
      {
        name: "Diced, ground and cut",
        items: [
          {
            name: "Diced Tomatoes in Juice",
            description:
              "California-processed diced tomatoes in juice, in 55-gallon drums and 300-gallon bins.",
            specs:
              "Options: With Calcium, Without Calcium; pH: 4.00 ± 0.40; Drained Weight: With Calcium: 63% or better, Without Calcium: As found; Calcium: With Calcium: 200 – 1400ppm, Without Calcium: As found; Cut sizes: ½x½x½, ¾x¾x¾, ⅜x½x⅜",
            packaging: "300-gallon bins; 55-gallon drums",
          },
          {
            name: "Coarse Ground Tomatoes in Puree",
            description:
              "California-processed coarse ground tomatoes in puree, in 55-gallon drums and 300-gallon bins.",
            specs:
              "Options: With Salt, Without Salt; Brix: 9.0 ± 1.0°Bx; Bostwick: ≤ 4.5; Color: USDA Grade A; pH: 4.00 ± 0.40; Rinse Drain Weight: 20% – 40%; Salt: With Salt: 0.4 – 0.9%, Without Salt: As found; Cut sizes: ⅜x½x⅜",
            packaging: "300-gallon bins; 55-gallon drums",
          },
          {
            name: "Coarse Ground Tomatoes in Puree – Extra Drain",
            description:
              "California-processed coarse ground tomatoes in puree – extra drain in 55-gallon drums and 300-gallon bins.",
            specs:
              "Options: With Salt, Without Salt; Brix: 9.0 ± 1.0°Bx; Bostwick: 4.5 – 6.5 cm; Color: USDA Grade A; pH: 4.00 ± 0.40; Rinse Drain Weight: 25% – 45%; Salt: With Salt: 0.4 – 0.9%, Without Salt: As found; Cut sizes: ⅜x½x⅜",
            packaging: "300-gallon bins; 55-gallon drums",
          },
          {
            name: "Random Kitchen Cut Tomatoes in Puree",
            description:
              "California-processed random kitchen cut tomatoes in puree, in 55-gallon drums and 300-gallon bins.",
            specs:
              "Brix: 9.0 ± 2.0°Brix; Bostwick: ≤ 4.5 cm; Color: USDA Grade A; pH: 4.00 ± 0.40; Rinse Drained Weight: 35 ± 10%; Salt: 0.4 – 0.9%; Cut sizes: ⅜”x½”x¾”",
            packaging: "300-gallon bins; 55-gallon drums",
          },
          {
            name: "Peeled Strip Cut Tomatoes in Puree",
            description:
              "California-processed peeled strip cut tomatoes in puree, in 55-gallon drums and 300-gallon bins.",
            specs:
              "Brix: 9.0 ± 2.0°Brix; Bostwick: ≤ 4.5 cm; Color: USDA Grade A; pH: 4.00 ± 0.40; Rinse Drained Weight: 35 ± 10%; Salt: 0.4 – 0.9%; Cut sizes: ¾”x¾”",
            packaging: "300-gallon bins; 55-gallon drums",
          },
        ],
      },
      {
        name: "Puree",
        items: [
          {
            name: "Tomato Puree - 1.07 Specific Gravity",
            description:
              "California-processed tomato puree - 1.07 specific gravity in 55-gallon drums and 300-gallon bins.",
            specs:
              "Specific gravity: 1.07; NTSS: 15-17% NTSS; Bostwick: ≤ 4.5 cm; pH: 4.30 ± 0.30; Color (USDA Score): Minimum 45.00",
            packaging: "300-gallon bins; 55-gallon drums",
          },
        ],
      },
      {
        name: "Fire-roasted and green",
        items: [
          {
            name: "Fire-Roasted Diced Tomatoes in Juice",
            description:
              "California-processed fire-roasted diced tomatoes in juice, in 55-gallon drums and 300-gallon bins.",
            specs:
              "Options: With Smoke Jce, Without Smoke Jce; pH: 4.00 ± 0.40; Drained Weight: 45% or better; Calcium: 200 – 1400 ppm; Salt: 0.50% – 0.90%; Cut sizes: ½x½x½, ¾x¾x¾, ⅜x½x⅜",
            packaging: "300-gallon bins; 55-gallon drums",
          },
          {
            name: "Heavy Fire-Roasted Crushed Tomatoes",
            description: "California-processed heavy fire-roasted crushed tomatoes.",
            specs:
              "Brix: 5.0 – 7.5 ˚Brix; pH: 3.80 – 4.20; Drained Weight: 25% – 45%; 3/8 milled tomato",
            packaging: "Not listed for this item",
          },
          {
            name: "Green Fire-Roasted Crushed Tomatoes",
            description: "California-processed green fire-roasted crushed tomatoes.",
            specs: "Bostwick: As Found; pH: 4.30 ± 0.30; Brix: 4.5 ± 1.5°Brix",
            packaging: "Not listed for this item",
          },
          {
            name: "Green Crushed Tomatoes",
            description: "California-processed green crushed tomatoes.",
            specs: "Bostwick: As Found; pH: 4.00 ± 0.40; Brix: 4.5 ± 1.5°Brix",
            packaging: "Not listed for this item",
          },
          {
            name: "Green Diced Tomatoes",
            description: "California-processed green diced tomatoes.",
            specs:
              "Drained Weight: Target 55%; 45% minimum; Diced Size: /8” x ½” x 3/8”; pH: 4.00 ± 0.40; Brix: 4.0 ± 1.5°Brix",
            packaging: "Not listed for this item",
          },
        ],
      },
      {
        name: "Ketchup base and formulated",
        items: [
          {
            name: "Ketchup Base",
            description:
              "California-processed ketchup base in 55-gallon drums and 300-gallon bins.",
            specs:
              "Brix: 32.00 ± 2.00°Brix; Bostwick: 4.0 – 6.5 cm; Color (USDA Score): USDA Grade A; pH: 3.60 – 3.90; Salt: 2.50 – 3.20%; Acidity: 0.90 – 1.40%; Screen sizes: 0.033, 0.045, 0.060",
            packaging: "300-gallon bins; 55-gallon drums",
          },
          {
            name: "Chili Sauce",
            description: "California-processed chili sauce in 55-gallon drums and 300-gallon bins.",
            specs:
              "Brix: 32.00 ± 2.00°Brix; pH: 3.60 ± 3.90; Bostwick: 4.0 – 5.5 cm; Color: USDA Grade A; pH: 3.60 – 3.90; Salt: 2.50 – 3.20%; Acidity: 0.90 – 1.40%; Screen sizes: 0.125, 0.156",
            packaging: "300-gallon bins; 55-gallon drums",
          },
        ],
      },
      {
        name: "Organic tomato products",
        items: [
          {
            name: "Organic Hot-Break Tomato Paste, 26-28% NTSS",
            description:
              "California-processed organic hot-break tomato paste, 26-28% NTSS, in 55-gallon drums and 300-gallon bins.",
            specs:
              "NTSS: 26.0 ± 1.0% NTSS / 28.0 ± 1.0% NTSS; Bostwick: ≤4.0 cm; pH: 4.30 ± 0.30; Color (USDA Score): Minimum 45.00; Finish: fine to coarse",
            packaging: "300-gallon bins; 55-gallon drums",
          },
          {
            name: "Organic Hot-Break Tomato Paste, 29-31% NTSS",
            description:
              "California-processed organic hot-break tomato paste, 29-31% NTSS, in 55-gallon drums and 300-gallon bins.",
            specs:
              "NTSS: 29.0 ± 1.0% NTSS / 31.0 ± 1.0% NTSS; Bostwick: 2.0 – 7.0 cm; pH: 4.30 ± 0.30; Color (USDA Score): Minimum 45.00; Finish: fine to coarse",
            packaging: "300-gallon bins; 55-gallon drums",
          },
          {
            name: "Organic Cold-Break Tomato Paste, 29-37% NTSS",
            description:
              "California-processed organic cold-break tomato paste, 29-37% NTSS, in 55-gallon drums and 300-gallon bins.",
            specs:
              "NTSS: 29.0 ± 1.0% NTSS / 31.0 ± 1.0% NTSS / 36.0 ± 1.0% NTSS / 37.0 ± 1.0% NTSS; Bostwick: 4.0 – 12.0 cm; pH: 4.30 ± 0.30; Color (USDA Score): Minimum 48.00; Finish: very fine to coarse",
            packaging: "300-gallon bins; 55-gallon drums",
          },
          {
            name: "Organic Hot-Break Concentrated Crushed Tomatoes, 26-28% NTSS",
            description:
              "California-processed organic hot-break concentrated crushed tomatoes, 26-28% NTSS, in 55-gallon drums and 300-gallon bins.",
            specs:
              "NTSS: 26.0 ± 1.0% NTSS / 28.0 ± 1.0% NTSS; Bostwick: ≤ 5.0 cm; pH: 4.30 ± 0.30; Color (USDA Score): Minimum 45.00; Finish: fine to coarse crush",
            packaging: "300-gallon bins; 55-gallon drums",
          },
          {
            name: "Organic Diced Tomatoes in Juice",
            description:
              "California-processed organic diced tomatoes in juice, in 55-gallon drums and 300-gallon bins.",
            specs:
              "Options: With Calcium, Without Calcium; pH: 4.00 ± 0.40; Drained Weight: With Calcium: 63% or better, Without Calcium: As found; Calcium: With Calcium: 200 – 1400ppm, Without Calcium: As found; Cut sizes: ½x½x½, ¾x¾x¾, ⅜x½x⅜",
            packaging: "300-gallon bins; 55-gallon drums",
          },
          {
            name: "Organic Coarse Ground Tomatoes in Puree",
            description:
              "California-processed organic coarse ground tomatoes in puree, in 55-gallon drums and 300-gallon bins.",
            specs:
              "Options: With Salt, Without Salt; Brix: 9.0 ± 1.0°Bx; Bostwick: ≤ 4.5 cm; Color: USDA Grade A; pH: 4.00 ± 0.40; Rinse Drain Weight: 20% – 40%; Salt: With Salt: 4.0% – 9.0%, Without Salt: As found; Cut sizes: ⅜x½x⅜",
            packaging: "300-gallon bins; 55-gallon drums",
          },
          {
            name: "Organic Coarse Ground Tomatoes in Puree – Extra Drain",
            description:
              "California-processed organic coarse ground tomatoes in puree – extra drain in 55-gallon drums and 300-gallon bins.",
            specs:
              "Options: With Salt, Without Salt; Brix: 9.0 ± 2.0°Bx; Bostwick: ≤ 4.5 cm; Color: USDA Grade A; pH: 4.00 ± 0.40; Rinse Drain Weight: 25% – 45%; Salt: With Salt: 4.0% – 9.0%, Without Salt: As found; Cut sizes: ⅜x½x⅜",
            packaging: "300-gallon bins; 55-gallon drums",
          },
        ],
      },
      {
        name: "Sun-dried and dehydrated",
        items: [
          {
            name: "Sun-Dried Tomatoes",
            description: "Bulk sun-dried tomatoes in 25 lb and 30 lb bag-in-box.",
            specs: "Individual forms not specified on bulk table",
            packaging: "30 lb bag-in-box; 25 lb bag-in-box",
          },
          {
            name: "Organic Sun-Dried Tomatoes",
            description: "Bulk organic sun-dried tomatoes in 25 lb and 30 lb bag-in-box.",
            specs: "Organic; individual forms not specified on bulk table",
            packaging: "30 lb bag-in-box; 25 lb bag-in-box",
          },
          {
            name: "Dehydrated Tomato Powder",
            description:
              "Dehydrated tomato powder for bulk use, with milling and custom blend options.",
            specs:
              "Mechanical and solar drying; milling to size, peel and seed separation available; GMO free, gluten free, solvent free, no additives; custom blends",
            packaging: "Bulk rail/train and tote",
          },
        ],
      },
      {
        name: "Vegetable & fruit powders",
        items: [
          {
            name: "Dehydrated Apple Powder",
            description:
              "Bulk dehydrated apple powder, available in bulk rail shipments and totes.",
            specs: "Brix/NTSS: unknown; grade: unknown",
            packaging: "Bulk rail/train and tote",
          },
          {
            name: "Dehydrated Broccoli Powder",
            description:
              "Bulk dehydrated broccoli powder, available in bulk rail shipments and totes.",
            specs: "Brix/NTSS: unknown; grade: unknown",
            packaging: "Bulk rail/train and tote",
          },
          {
            name: "Dehydrated Pumpkin Powder",
            description:
              "Bulk dehydrated pumpkin powder, available in bulk rail shipments and totes.",
            specs: "Brix/NTSS: unknown; grade: unknown",
            packaging: "Bulk rail/train and tote",
          },
        ],
      },
      {
        name: "Retail and foodservice — tomato products",
        items: [
          {
            name: "Whole Peeled Tomatoes in Heavy Juice (Retail and Foodservice)",
            description:
              "Whole Peeled Tomatoes in Heavy Juice for retail and foodservice, packed in #10 pouch.",
            specs: "Retail/foodservice pack; Brix/NTSS: unknown",
            packaging: "#10 pouch",
          },
          {
            name: "Whole Peeled in Puree (Retail and Foodservice)",
            description:
              "Whole Peeled in Puree for retail and foodservice, packed in 15 oz can, 28 oz can, #10 can, #10 pouch.",
            specs: "Retail/foodservice pack; Brix/NTSS: unknown",
            packaging: "15 oz can, 28 oz can, #10 can, #10 pouch",
          },
          {
            name: "Whole Peeled in Juice (Retail and Foodservice)",
            description:
              "Whole Peeled in Juice for retail and foodservice, packed in 15 oz can, 28 oz can, #10 can, #10 pouch.",
            specs: "Retail/foodservice pack; Brix/NTSS: unknown",
            packaging: "15 oz can, 28 oz can, #10 can, #10 pouch",
          },
          {
            name: "Whole Peeled Pear Tomatoes w/ Basil (Retail and Foodservice)",
            description:
              "Whole Peeled Pear Tomatoes w/ Basil for retail and foodservice, packed in 28 oz can, #10 can.",
            specs: "Retail/foodservice pack; Brix/NTSS: unknown",
            packaging: "28 oz can, #10 can",
          },
          {
            name: "Extra Heavy Concentrated Crushed (Retail and Foodservice)",
            description:
              "Extra Heavy Concentrated Crushed for retail and foodservice, packed in 15 oz can, 28 oz can, #10 can, #10 pouch.",
            specs: "Retail/foodservice pack; Brix/NTSS: unknown",
            packaging: "15 oz can, 28 oz can, #10 can, #10 pouch",
          },
          {
            name: "Ground Peeled/Crushed in Puree (Retail and Foodservice)",
            description:
              "Ground Peeled/Crushed in Puree for retail and foodservice, packed in 15 oz can, 28 oz can, #10 can, #10 pouch.",
            specs: "Retail/foodservice pack; Brix/NTSS: unknown",
            packaging: "15 oz can, 28 oz can, #10 can, #10 pouch",
          },
          {
            name: "Kitchen Cut/Random Strips in Puree (Retail and Foodservice)",
            description:
              "Kitchen Cut/Random Strips in Puree for retail and foodservice, packed in #10 can, #10 pouch.",
            specs: "Retail/foodservice pack; Brix/NTSS: unknown",
            packaging: "#10 can, #10 pouch",
          },
          {
            name: "Tomato Paste 24% (Retail and Foodservice)",
            description:
              "Tomato Paste 24% for retail and foodservice, packed in 6 oz can, 12 oz can, 15 oz can, 28 oz can, #10 can, #10 pouch.",
            specs: "24% (basis not further specified)",
            packaging: "6 oz can, 12 oz can, 15 oz can, 28 oz can, #10 can, #10 pouch",
          },
          {
            name: "Tomato Puree - 1.06 (Retail and Foodservice)",
            description:
              "Tomato Puree - 1.06 for retail and foodservice, packed in 15 oz can, 28 oz can, #10 can, #10 pouch.",
            specs: "1.06 specific gravity (as named); Brix/NTSS: unknown",
            packaging: "15 oz can, 28 oz can, #10 can, #10 pouch",
          },
          {
            name: "Diced Tomatoes (Sweet Style, Retail and Foodservice)",
            description:
              "Diced Tomatoes — Sweet Style for retail and foodservice, packed in #10 pouch.",
            specs: "Retail/foodservice diced tomatoes; Brix/NTSS: unknown",
            packaging: "#10 pouch",
          },
          {
            name: 'Diced Tomatoes in Juice - 1" (Retail and Foodservice)',
            description:
              'Diced Tomatoes in Juice - 1" for retail and foodservice, packed in 15 oz can, 28 oz can, #10 can, #10 pouch.',
            specs: 'Dice size 1"; Retail/foodservice pack; Brix/NTSS: unknown',
            packaging: "15 oz can, 28 oz can, #10 can, #10 pouch",
          },
          {
            name: 'Diced Tomatoes in Juice - 3/4" (Retail and Foodservice)',
            description:
              'Diced Tomatoes in Juice - 3/4" for retail and foodservice, packed in 15 oz can, 28 oz can, #10 can, #10 pouch.',
            specs: 'Dice size 3/4"; Retail/foodservice pack; Brix/NTSS: unknown',
            packaging: "15 oz can, 28 oz can, #10 can, #10 pouch",
          },
          {
            name: "Petite Diced Tomatoes in Juice (Retail and Foodservice)",
            description:
              "Petite Diced Tomatoes in Juice for retail and foodservice, packed in 15 oz can, 28 oz can, #10 can, #10 pouch.",
            specs: "Retail/foodservice pack; Brix/NTSS: unknown",
            packaging: "15 oz can, 28 oz can, #10 can, #10 pouch",
          },
          {
            name: "Italian Diced Tomatoes in Juice (Retail and Foodservice)",
            description:
              "Italian Diced Tomatoes in Juice for retail and foodservice, packed in 15 oz can, 28 oz can.",
            specs: "Retail/foodservice pack; Brix/NTSS: unknown",
            packaging: "15 oz can, 28 oz can",
          },
          {
            name: "Fire-Roasted Diced Tomatoes in Juice (Retail and Foodservice)",
            description:
              "Fire-Roasted Diced Tomatoes in Juice for retail and foodservice, packed in 15 oz can, 28 oz can, #10 can, #10 pouch.",
            specs: "Retail/foodservice pack; Brix/NTSS: unknown",
            packaging: "15 oz can, 28 oz can, #10 can, #10 pouch",
          },
          {
            name: "Organic Fire-Roasted Diced Tomatoes in Juice (Retail and Foodservice)",
            description:
              "Organic Fire-Roasted Diced Tomatoes in Juice for retail and foodservice, packed in 15 oz can, 28 oz can, #10 can.",
            specs: "Organic; Retail/foodservice pack; Brix/NTSS: unknown",
            packaging: "15 oz can, 28 oz can, #10 can",
          },
        ],
      },
      {
        name: "Retail and foodservice — sauces",
        items: [
          {
            name: "Tomato Sauce (Retail and Foodservice)",
            description:
              "Tomato Sauce for retail and foodservice, packed in 8 oz can, 12 oz can, 15 oz can, 28 oz can, #10 can, #10 pouch.",
            specs: "Retail/foodservice pack; Brix/NTSS: unknown",
            packaging: "8 oz can, 12 oz can, 15 oz can, 28 oz can, #10 can, #10 pouch",
          },
          {
            name: "Spaghetti Sauce (Retail and Foodservice)",
            description:
              "Spaghetti Sauce for retail and foodservice, packed in 28 oz can, #10 can.",
            specs: "Retail/foodservice pack; Brix/NTSS: unknown",
            packaging: "28 oz can, #10 can",
          },
          {
            name: "Pizzeria-Style Pizza Sauce (Retail and Foodservice)",
            description:
              "Pizzeria-Style Pizza Sauce for retail and foodservice, packed in #10 pouch.",
            specs: "Retail/foodservice pack; Brix/NTSS: unknown",
            packaging: "#10 pouch",
          },
          {
            name: "Neapolitan-Style Pizza Sauce (Retail and Foodservice)",
            description:
              "Neapolitan-Style Pizza Sauce for retail and foodservice, packed in #10 pouch.",
            specs: "Retail/foodservice pack; Brix/NTSS: unknown",
            packaging: "#10 pouch",
          },
          {
            name: "Fully Prepared Pizza Sauce (Retail and Foodservice)",
            description:
              "Fully Prepared Pizza Sauce for retail and foodservice, packed in 15 oz can, 28 oz can, #10 can, #10 pouch.",
            specs: "Retail/foodservice pack; Brix/NTSS: unknown",
            packaging: "15 oz can, 28 oz can, #10 can, #10 pouch",
          },
          {
            name: "Smooth Marinara (Retail and Foodservice)",
            description:
              "Smooth Marinara for retail and foodservice, packed in 15 oz can, 28 oz can, #10 can.",
            specs: "Retail/foodservice pack; Brix/NTSS: unknown",
            packaging: "15 oz can, 28 oz can, #10 can",
          },
          {
            name: "Chunky Marinara (Retail and Foodservice)",
            description:
              "Chunky Marinara for retail and foodservice, packed in 15 oz can, 28 oz can, #10 can, #10 pouch.",
            specs: "Retail/foodservice pack; Brix/NTSS: unknown",
            packaging: "15 oz can, 28 oz can, #10 can, #10 pouch",
          },
          {
            name: "Fire-Roasted Salsa (Retail and Foodservice)",
            description:
              "Fire-Roasted Salsa for retail and foodservice, packed in 15 oz can, 28 oz can, #10 can, #10 pouch.",
            specs: "Retail/foodservice pack; Brix/NTSS: unknown",
            packaging: "15 oz can, 28 oz can, #10 can, #10 pouch",
          },
        ],
      },
      {
        name: "Retail and foodservice — sun-dried",
        items: [
          {
            name: "Sun Dried Tomato Halves (Retail and Foodservice)",
            description:
              "Sun Dried Tomato Halves for retail and foodservice, packed in 5lb bag-in-box.",
            specs: "Retail/foodservice pack; Brix/NTSS: unknown",
            packaging: "5lb bag-in-box",
          },
          {
            name: "Sun Dried Tomato Julienne Cut (Retail and Foodservice)",
            description:
              "Sun Dried Tomato Julienne Cut for retail and foodservice, packed in 5lb bag-in-box.",
            specs: "Retail/foodservice pack; Brix/NTSS: unknown",
            packaging: "5lb bag-in-box",
          },
        ],
      },
    ],
  },
  {
    number: "02",
    name: "Oils",
    description:
      "A full line covering industrial oils, soap-making items, and dressings, in bulk and packaged formats. Spec sheets and documentation are available on request for every program we quote.",
    groups: [
      {
        name: "Vegetable oils — standard and high-oleic",
        items: [
          {
            name: "Corn Oil",
            description:
              "Corn Oil, refined, bleached, winterized and deodorized (RBWD). Options: Non-GMO and expeller-pressed.",
            specs:
              "RBWD (refined, bleached, winterized and deodorized); Non-GMO available; Expeller pressed available; Smoke point: 425°F",
            packaging:
              "Not listed for this item. Packaging across the oil line ranges from bottles and jars to drums, totes and tank wagons.",
          },
          {
            name: "Canola Oil",
            description:
              "Canola Oil, refined, bleached and deodorized (RBD). Options: organic, Non-GMO and expeller-pressed.",
            specs:
              "RBD (refined, bleached and deodorized); Organic available; Non-GMO available; Expeller pressed available; Smoke point: 425°F",
            packaging:
              "Not listed for this item. Packaging across the oil line ranges from bottles and jars to drums, totes and tank wagons.",
          },
          {
            name: "High Oleic Canola Oil",
            description:
              "High Oleic Canola Oil, refined, bleached and deodorized (RBD). Options: Non-GMO and expeller-pressed.",
            specs:
              "RBD (refined, bleached and deodorized); Non-GMO available; Expeller pressed available; Smoke point: 425°F",
            packaging:
              "Not listed for this item. Packaging across the oil line ranges from bottles and jars to drums, totes and tank wagons.",
          },
          {
            name: "Coconut Oil",
            description:
              "Coconut Oil, refined, bleached, winterized and deodorized (RBWD). Options: organic, Non-GMO and expeller-pressed.",
            specs:
              "RBWD (refined, bleached, winterized and deodorized); Organic available; Non-GMO available; Expeller pressed available; Form: Plastic/solid; fully hydrogenated version also available",
            packaging:
              "Not listed for this item. Packaging across the oil line ranges from bottles and jars to drums, totes and tank wagons.",
          },
          {
            name: "Extra Virgin Coconut Oil",
            description:
              "Extra Virgin Coconut Oil. Options: organic, Non-GMO and expeller-pressed.",
            specs:
              "RBD (refined, bleached and deodorized); Organic available; Non-GMO available; Expeller pressed available; Form: Plastic/solid",
            packaging:
              "Not listed for this item. Packaging across the oil line ranges from bottles and jars to drums, totes and tank wagons.",
          },
          {
            name: "Cottonseed Oil (Winterized)",
            description:
              "Cottonseed Oil (Winterized), refined, bleached, winterized and deodorized (RBWD).",
            specs: "RBWD (refined, bleached, winterized and deodorized)",
            packaging:
              "Not listed for this item. Packaging across the oil line ranges from bottles and jars to drums, totes and tank wagons.",
          },
          {
            name: "Cottonseed Oil",
            description: "Cottonseed Oil, refined, bleached and deodorized (RBD).",
            specs: "RBD (refined, bleached and deodorized)",
            packaging:
              "Not listed for this item. Packaging across the oil line ranges from bottles and jars to drums, totes and tank wagons.",
          },
          {
            name: "Peanut Oil",
            description: "Peanut Oil, refined, bleached and deodorized (RBD). Options: Non-GMO.",
            specs: "RBD (refined, bleached and deodorized); Non-GMO available; Smoke point: 425°F",
            packaging:
              "Not listed for this item. Packaging across the oil line ranges from bottles and jars to drums, totes and tank wagons.",
          },
          {
            name: "High Oleic Safflower Oil",
            description:
              "High Oleic Safflower Oil, refined, bleached and deodorized (RBD). Options: organic, Non-GMO and expeller-pressed.",
            specs:
              "RBD (refined, bleached and deodorized); Organic available; Non-GMO available; Expeller pressed available",
            packaging:
              "Not listed for this item. Packaging across the oil line ranges from bottles and jars to drums, totes and tank wagons.",
          },
          {
            name: "Soybean Oil",
            description:
              "Soybean Oil, refined, bleached and deodorized (RBD). Options: organic, Non-GMO and expeller-pressed.",
            specs:
              "RBD (refined, bleached and deodorized); Organic available; Non-GMO available; Expeller pressed available; Smoke point: 400°F",
            packaging:
              "Not listed for this item. Packaging across the oil line ranges from bottles and jars to drums, totes and tank wagons.",
          },
          {
            name: "High Oleic Soybean Oil",
            description: "High Oleic Soybean Oil, refined, bleached and deodorized (RBD).",
            specs: "RBD (refined, bleached and deodorized); Smoke point: 425°F",
            packaging:
              "Not listed for this item. Packaging across the oil line ranges from bottles and jars to drums, totes and tank wagons.",
          },
          {
            name: "High Oleic Sunflower Oil",
            description:
              "High Oleic Sunflower Oil, refined, bleached, winterized and deodorized (RBWD). Options: organic, Non-GMO and expeller-pressed.",
            specs:
              "RBWD (refined, bleached, winterized and deodorized); Organic available; Non-GMO available; Expeller pressed available; Smoke point: 400°F",
            packaging:
              "Not listed for this item. Packaging across the oil line ranges from bottles and jars to drums, totes and tank wagons.",
          },
          {
            name: "Mid Oleic Sunflower Oil",
            description:
              "Mid Oleic Sunflower Oil, refined, bleached and deodorized (RBD). Options: organic, Non-GMO and expeller-pressed.",
            specs:
              "RBD (refined, bleached and deodorized); Organic available; Non-GMO available; Expeller pressed available",
            packaging:
              "Not listed for this item. Packaging across the oil line ranges from bottles and jars to drums, totes and tank wagons.",
          },
        ],
      },
      {
        name: "Olive oils by grade",
        items: [
          {
            name: "Extra Virgin Olive Oil",
            description: "Extra Virgin Olive Oil. Options: organic, Non-GMO and expeller-pressed.",
            specs:
              "Cold-pressed, without refining; Organic available; Non-GMO available; Expeller pressed available; Smoke point: 375°F",
            packaging:
              "Not listed for this item. Packaging across the oil line ranges from bottles and jars to drums, totes and tank wagons.",
          },
          {
            name: "Pure Olive Oil",
            description: "Pure Olive Oil. Options: Non-GMO and expeller-pressed.",
            specs:
              "Blend of extra virgin and refined olive oil; Non-GMO available; Expeller pressed available",
            packaging:
              "Not listed for this item. Packaging across the oil line ranges from bottles and jars to drums, totes and tank wagons.",
          },
          {
            name: "Riviera Olive Oil",
            description: "Riviera Olive Oil. Options: Non-GMO and expeller-pressed.",
            specs:
              "Blend of extra virgin and refined olive oil; Non-GMO available; Expeller pressed available",
            packaging:
              "Not listed for this item. Packaging across the oil line ranges from bottles and jars to drums, totes and tank wagons.",
          },
          {
            name: "Refined Olive Oil",
            description:
              "Refined Olive Oil, refined, bleached and deodorized (RBD). Options: Non-GMO and expeller-pressed.",
            specs:
              "RBD (refined, bleached and deodorized); Non-GMO available; Expeller pressed available",
            packaging:
              "Not listed for this item. Packaging across the oil line ranges from bottles and jars to drums, totes and tank wagons.",
          },
          {
            name: "Pomace Olive Oil",
            description:
              "Pomace Olive Oil, refined, bleached and deodorized (RBD). Options: Non-GMO.",
            specs: "RBD (refined, bleached and deodorized); Non-GMO available",
            packaging:
              "Not listed for this item. Packaging across the oil line ranges from bottles and jars to drums, totes and tank wagons.",
          },
          {
            name: "Virgin Olive Oil",
            description: "Virgin olive oil; contact us to confirm availability and specifications.",
            specs: "Listed among olive oil types; numeric specifications: unknown",
            packaging: "Not listed",
          },
          {
            name: "Packaged Olive Oil, Non-GMO",
            description: "Packaged Non-GMO olive oil in 1-liter and 1-gallon sizes.",
            specs: "Trans-fat free; Non-GMO; grade unknown",
            packaging: "1 liter; 1 gallon",
          },
        ],
      },
      {
        name: "Sesame oils",
        items: [
          {
            name: "Sesame Seed Oil",
            description: "Sesame Seed Oil. Options: organic, Non-GMO and expeller-pressed.",
            specs:
              "Available as RBWD or unrefined; Organic available; Non-GMO available; Expeller pressed available; Smoke point: 325°F",
            packaging:
              "Not listed for this item. Packaging across the oil line ranges from bottles and jars to drums, totes and tank wagons.",
          },
          {
            name: "Toasted Sesame Seed Oil",
            description: "Toasted Sesame Seed Oil. Options: organic, Non-GMO and expeller-pressed.",
            specs:
              "Organic available; Non-GMO available; Expeller pressed available; Form: Toasted Sesame Seed Oil",
            packaging:
              "Not listed for this item. Packaging across the oil line ranges from bottles and jars to drums, totes and tank wagons.",
          },
        ],
      },
      {
        name: "Animal fats",
        items: [
          {
            name: "Animal Fat Shortening",
            description: "Animal Fat Shortening.",
            specs: "Undeodorized or deodorized; Form: Plastic/solid",
            packaging:
              "Not listed for this item. Packaging across the oil line ranges from bottles and jars to drums, totes and tank wagons.",
          },
          {
            name: "Beef Fat",
            description: "Beef Fat.",
            specs: "Rendered or deodorized; Form: Plastic/solid",
            packaging:
              "Not listed for this item. Packaging across the oil line ranges from bottles and jars to drums, totes and tank wagons.",
          },
          {
            name: "Lard",
            description: "Lard.",
            specs: "Rendered or deodorized; Form: Plastic/solid",
            packaging:
              "Not listed for this item. Packaging across the oil line ranges from bottles and jars to drums, totes and tank wagons.",
          },
          {
            name: "Beef Tallow",
            description: "Beef Tallow.",
            specs:
              "Smoke point 400°F; grass-fed and Wagyu available; no additives; gluten free; milk free; sugar free; private label available",
            packaging: "7.25 oz jars up to 50 lb cubes",
          },
        ],
      },
      {
        name: "Shortenings, palm and margarine",
        items: [
          {
            name: "All Purpose Shortening",
            description: "All Purpose Shortening. Options: Non-GMO and sustainable.",
            specs:
              "Processing details: unknown; Sustainable available; Non-GMO available; Form: Plastic/solid",
            packaging:
              "Not listed for this item. Packaging across the oil line ranges from bottles and jars to drums, totes and tank wagons.",
          },
          {
            name: "Cake Shortening",
            description: "Cake Shortening. Options: Non-GMO and sustainable.",
            specs:
              "Processing details: unknown; Sustainable available; Non-GMO available; Form: Plastic/solid",
            packaging:
              "Not listed for this item. Packaging across the oil line ranges from bottles and jars to drums, totes and tank wagons.",
          },
          {
            name: "Cake & Icing Shortening",
            description: "Cake & Icing Shortening. Options: Non-GMO and sustainable.",
            specs:
              "Processing details: unknown; Sustainable available; Non-GMO available; Form: Plastic/solid",
            packaging:
              "Not listed for this item. Packaging across the oil line ranges from bottles and jars to drums, totes and tank wagons.",
          },
          {
            name: "Clear Liquid Shortenings",
            description: "Clear Liquid Shortenings, refined, bleached and deodorized (RBD).",
            specs: "RBD (refined, bleached and deodorized); Form: Clear liquid; Smoke point: 400°F",
            packaging:
              "Not listed for this item. Packaging across the oil line ranges from bottles and jars to drums, totes and tank wagons.",
          },
          {
            name: "Creamy Liquid Shortenings",
            description:
              "Creamy Liquid Shortenings, refined, bleached and deodorized (RBD). Options: sustainable.",
            specs:
              "RBD, fully hydrogenated; Sustainable available; Form: Creamy liquid; Smoke point: 400°F",
            packaging:
              "Not listed for this item. Packaging across the oil line ranges from bottles and jars to drums, totes and tank wagons.",
          },
          {
            name: "Donut Fry/Heavy Duty Fry",
            description: "Donut Fry/Heavy Duty Fry. Options: Non-GMO.",
            specs: "Processing details: unknown; Non-GMO available; Form: Plastic/solid",
            packaging:
              "Not listed for this item. Packaging across the oil line ranges from bottles and jars to drums, totes and tank wagons.",
          },
          {
            name: "Liquid Margarine (Zero Trans)",
            description: "Liquid Margarine (Zero Trans). Options: Non-GMO.",
            specs: "Processing details: unknown; Non-GMO available; Form: Creamy liquid",
            packaging:
              "Not listed for this item. Packaging across the oil line ranges from bottles and jars to drums, totes and tank wagons.",
          },
          {
            name: "Palm Oil Blends",
            description:
              "Palm Oil Blends, refined, bleached and deodorized (RBD). Options: Non-GMO and sustainable.",
            specs:
              "RBD (refined, bleached and deodorized); Sustainable available; Non-GMO available; Form: Plastic/solid",
            packaging:
              "Not listed for this item. Packaging across the oil line ranges from bottles and jars to drums, totes and tank wagons.",
          },
          {
            name: "Palm Kernel Oil & Flakes",
            description:
              "Palm Kernel Oil & Flakes, refined, bleached and deodorized (RBD). Options: Non-GMO and sustainable.",
            specs: "RBD, fully hydrogenated; Sustainable available; Non-GMO available; Form: Solid",
            packaging:
              "Not listed for this item. Packaging across the oil line ranges from bottles and jars to drums, totes and tank wagons.",
          },
          {
            name: "Non-Palm-Based Shortenings",
            description:
              "Non-Palm-Based Shortenings, refined, bleached and deodorized (RBD). Options: Non-GMO.",
            specs: "RBD (refined, bleached and deodorized); Non-GMO available; Form: Plastic/solid",
            packaging:
              "Not listed for this item. Packaging across the oil line ranges from bottles and jars to drums, totes and tank wagons.",
          },
          {
            name: "Palm Oil & Extra Virgin Palm Oil",
            description:
              "Palm Oil & Extra Virgin Palm Oil. Options: organic, Non-GMO and sustainable.",
            specs:
              "RBD (refined, bleached and deodorized); Sustainable available; Non-GMO available; Organic available; Form: Plastic/solid",
            packaging:
              "Not listed for this item. Packaging across the oil line ranges from bottles and jars to drums, totes and tank wagons.",
          },
          {
            name: "Palm Olein",
            description:
              "Palm Olein, refined, bleached and deodorized (RBD). Options: organic, Non-GMO and sustainable.",
            specs:
              "RBD, fractionated; Sustainable available; Non-GMO available; Organic available; Form: Creamy liquid",
            packaging:
              "Not listed for this item. Packaging across the oil line ranges from bottles and jars to drums, totes and tank wagons.",
          },
          {
            name: "Palm Stearins",
            description:
              "Palm Stearins, refined, bleached and deodorized (RBD). Options: organic, Non-GMO and sustainable.",
            specs:
              "RBD (refined, bleached and deodorized); Sustainable available; Non-GMO available; Organic available; Form: Solid",
            packaging:
              "Not listed for this item. Packaging across the oil line ranges from bottles and jars to drums, totes and tank wagons.",
          },
          {
            name: "Pan & Grill Oil",
            description: "Pan & Grill Oil. Options: Non-GMO.",
            specs:
              "Processing details: unknown; Non-GMO available; Form: Creamy liquid; Smoke point: 400°F",
            packaging:
              "Not listed for this item. Packaging across the oil line ranges from bottles and jars to drums, totes and tank wagons.",
          },
          {
            name: "High-Ratio Shortening",
            description: "High-Ratio Shortening. Options: Non-GMO.",
            specs: "Processing details: unknown; Non-GMO available; Form: Plastic/solid",
            packaging:
              "Not listed for this item. Packaging across the oil line ranges from bottles and jars to drums, totes and tank wagons.",
          },
        ],
      },
      {
        name: "Specialty oils, butters and waxes",
        items: [
          {
            name: "Abyssinian Seed Oil",
            description: "Abyssinian Seed Oil; request specifications for available grades.",
            specs: "Grade, refined/unrefined and organic status: unknown",
            packaging:
              "Not listed for this item. Packaging across the oil line ranges from bottles and jars to drums, totes and tank wagons.",
          },
          {
            name: "Sweet Almond Oil",
            description: "Sweet Almond Oil; request specifications for available grades.",
            specs: "Grade, refined/unrefined and organic status: unknown",
            packaging:
              "Not listed for this item. Packaging across the oil line ranges from bottles and jars to drums, totes and tank wagons.",
          },
          {
            name: "Apricot Kernel Oil",
            description: "Apricot Kernel Oil; request specifications for available grades.",
            specs: "Grade, refined/unrefined and organic status: unknown",
            packaging:
              "Not listed for this item. Packaging across the oil line ranges from bottles and jars to drums, totes and tank wagons.",
          },
          {
            name: "Argan Oil",
            description: "Argan Oil; request specifications for available grades.",
            specs: "Grade, refined/unrefined and organic status: unknown",
            packaging:
              "Not listed for this item. Packaging across the oil line ranges from bottles and jars to drums, totes and tank wagons.",
          },
          {
            name: "Avocado Oil",
            description: "Avocado Oil; request specifications for available grades.",
            specs: "Grade, refined/unrefined and organic status: unknown",
            packaging:
              "Not listed for this item. Packaging across the oil line ranges from bottles and jars to drums, totes and tank wagons.",
          },
          {
            name: "Babassu Oil",
            description: "Babassu Oil; request specifications for available grades.",
            specs: "Grade, refined/unrefined and organic status: unknown",
            packaging:
              "Not listed for this item. Packaging across the oil line ranges from bottles and jars to drums, totes and tank wagons.",
          },
          {
            name: "Beeswax (White/Yellow)",
            description: "Beeswax (White/Yellow); request specifications for available grades.",
            specs: "Grade, refined/unrefined and organic status: unknown",
            packaging:
              "Not listed for this item. Packaging across the oil line ranges from bottles and jars to drums, totes and tank wagons.",
          },
          {
            name: "Black Cumin Oil",
            description: "Black Cumin Oil; request specifications for available grades.",
            specs: "Grade, refined/unrefined and organic status: unknown",
            packaging:
              "Not listed for this item. Packaging across the oil line ranges from bottles and jars to drums, totes and tank wagons.",
          },
          {
            name: "Black Currant Oil",
            description: "Black Currant Oil; request specifications for available grades.",
            specs: "Grade, refined/unrefined and organic status: unknown",
            packaging:
              "Not listed for this item. Packaging across the oil line ranges from bottles and jars to drums, totes and tank wagons.",
          },
          {
            name: "Borage Seed Oil",
            description: "Borage Seed Oil; request specifications for available grades.",
            specs: "Grade, refined/unrefined and organic status: unknown",
            packaging:
              "Not listed for this item. Packaging across the oil line ranges from bottles and jars to drums, totes and tank wagons.",
          },
          {
            name: "Castor Oils",
            description: "Castor Oils; request specifications for available grades.",
            specs: "Grade, refined/unrefined and organic status: unknown",
            packaging:
              "Not listed for this item. Packaging across the oil line ranges from bottles and jars to drums, totes and tank wagons.",
          },
          {
            name: "Cocoa Butter",
            description: "Cocoa Butter; request specifications for available grades.",
            specs: "Grade, refined/unrefined and organic status: unknown",
            packaging:
              "Not listed for this item. Packaging across the oil line ranges from bottles and jars to drums, totes and tank wagons.",
          },
          {
            name: "Custom Soap Blends",
            description: "Custom Soap Blends; request specifications for available grades.",
            specs: "Grade, refined/unrefined and organic status: unknown",
            packaging:
              "Not listed for this item. Packaging across the oil line ranges from bottles and jars to drums, totes and tank wagons.",
          },
          {
            name: "Emulsifying Wax",
            description: "Emulsifying Wax; request specifications for available grades.",
            specs: "Grade, refined/unrefined and organic status: unknown",
            packaging:
              "Not listed for this item. Packaging across the oil line ranges from bottles and jars to drums, totes and tank wagons.",
          },
          {
            name: "Evening Primrose Oil",
            description: "Evening Primrose Oil; request specifications for available grades.",
            specs: "Grade, refined/unrefined and organic status: unknown",
            packaging:
              "Not listed for this item. Packaging across the oil line ranges from bottles and jars to drums, totes and tank wagons.",
          },
          {
            name: "Flaxseed Oil",
            description: "Flaxseed Oil; request specifications for available grades.",
            specs: "Grade, refined/unrefined and organic status: unknown",
            packaging:
              "Not listed for this item. Packaging across the oil line ranges from bottles and jars to drums, totes and tank wagons.",
          },
          {
            name: "Grapeseed Oil",
            description: "Grapeseed Oil; request specifications for available grades.",
            specs: "Grade, refined/unrefined and organic status: unknown",
            packaging:
              "Not listed for this item. Packaging across the oil line ranges from bottles and jars to drums, totes and tank wagons.",
          },
          {
            name: "Hazelnut Oil",
            description: "Hazelnut Oil; request specifications for available grades.",
            specs: "Grade, refined/unrefined and organic status: unknown",
            packaging:
              "Not listed for this item. Packaging across the oil line ranges from bottles and jars to drums, totes and tank wagons.",
          },
          {
            name: "Hempseed Oil",
            description: "Hempseed Oil; request specifications for available grades.",
            specs: "Grade, refined/unrefined and organic status: unknown",
            packaging:
              "Not listed for this item. Packaging across the oil line ranges from bottles and jars to drums, totes and tank wagons.",
          },
          {
            name: "Jojoba Oil (Golden/Colorless)",
            description:
              "Jojoba Oil (Golden/Colorless); request specifications for available grades.",
            specs: "Grade, refined/unrefined and organic status: unknown",
            packaging:
              "Not listed for this item. Packaging across the oil line ranges from bottles and jars to drums, totes and tank wagons.",
          },
          {
            name: "Karanja Oil",
            description: "Karanja Oil; request specifications for available grades.",
            specs: "Grade, refined/unrefined and organic status: unknown",
            packaging:
              "Not listed for this item. Packaging across the oil line ranges from bottles and jars to drums, totes and tank wagons.",
          },
          {
            name: "Kokum Butter",
            description: "Kokum Butter; request specifications for available grades.",
            specs: "Grade, refined/unrefined and organic status: unknown",
            packaging:
              "Not listed for this item. Packaging across the oil line ranges from bottles and jars to drums, totes and tank wagons.",
          },
          {
            name: "Lanolin",
            description: "Lanolin; request specifications for available grades.",
            specs: "Grade, refined/unrefined and organic status: unknown",
            packaging:
              "Not listed for this item. Packaging across the oil line ranges from bottles and jars to drums, totes and tank wagons.",
          },
          {
            name: "Lanolin Oil USP",
            description: "Lanolin Oil USP; request specifications for available grades.",
            specs: "Grade, refined/unrefined and organic status: unknown",
            packaging:
              "Not listed for this item. Packaging across the oil line ranges from bottles and jars to drums, totes and tank wagons.",
          },
          {
            name: "Linoleic Sunflower Oil",
            description: "Linoleic Sunflower Oil; request specifications for available grades.",
            specs: "Grade, refined/unrefined and organic status: unknown",
            packaging:
              "Not listed for this item. Packaging across the oil line ranges from bottles and jars to drums, totes and tank wagons.",
          },
          {
            name: "Macadamia Nut Oil",
            description: "Macadamia Nut Oil; request specifications for available grades.",
            specs: "Grade, refined/unrefined and organic status: unknown",
            packaging:
              "Not listed for this item. Packaging across the oil line ranges from bottles and jars to drums, totes and tank wagons.",
          },
          {
            name: "Mango Butter",
            description: "Mango Butter; request specifications for available grades.",
            specs: "Grade, refined/unrefined and organic status: unknown",
            packaging:
              "Not listed for this item. Packaging across the oil line ranges from bottles and jars to drums, totes and tank wagons.",
          },
          {
            name: "MCT Oil",
            description: "MCT Oil; request specifications for available grades.",
            specs: "Grade, refined/unrefined and organic status: unknown",
            packaging:
              "Not listed for this item. Packaging across the oil line ranges from bottles and jars to drums, totes and tank wagons.",
          },
          {
            name: "Meadowfoam Seed Oil",
            description: "Meadowfoam Seed Oil; request specifications for available grades.",
            specs: "Grade, refined/unrefined and organic status: unknown",
            packaging:
              "Not listed for this item. Packaging across the oil line ranges from bottles and jars to drums, totes and tank wagons.",
          },
          {
            name: "Neem Oil",
            description: "Neem Oil; request specifications for available grades.",
            specs: "Grade, refined/unrefined and organic status: unknown",
            packaging:
              "Not listed for this item. Packaging across the oil line ranges from bottles and jars to drums, totes and tank wagons.",
          },
          {
            name: "Pumpkin Seed Oil",
            description: "Pumpkin Seed Oil; request specifications for available grades.",
            specs: "Grade, refined/unrefined and organic status: unknown",
            packaging:
              "Not listed for this item. Packaging across the oil line ranges from bottles and jars to drums, totes and tank wagons.",
          },
          {
            name: "Rice Bran Oil",
            description: "Rice Bran Oil; request specifications for available grades.",
            specs: "Grade, refined/unrefined and organic status: unknown",
            packaging:
              "Not listed for this item. Packaging across the oil line ranges from bottles and jars to drums, totes and tank wagons.",
          },
          {
            name: "Shea Butters",
            description: "Shea Butters; request specifications for available grades.",
            specs: "Grade, refined/unrefined and organic status: unknown",
            packaging:
              "Not listed for this item. Packaging across the oil line ranges from bottles and jars to drums, totes and tank wagons.",
          },
          {
            name: "Soybean Flakes",
            description: "Soybean Flakes; request specifications for available grades.",
            specs: "Grade, refined/unrefined and organic status: unknown",
            packaging:
              "Not listed for this item. Packaging across the oil line ranges from bottles and jars to drums, totes and tank wagons.",
          },
          {
            name: "Melt & Pour Soap Bases",
            description: "Melt & Pour Soap Bases; request specifications for available grades.",
            specs: "Grade, refined/unrefined and organic status: unknown",
            packaging:
              "Not listed for this item. Packaging across the oil line ranges from bottles and jars to drums, totes and tank wagons.",
          },
          {
            name: "Walnut Oil",
            description: "Walnut Oil; request specifications for available grades.",
            specs: "Grade, refined/unrefined and organic status: unknown",
            packaging:
              "Not listed for this item. Packaging across the oil line ranges from bottles and jars to drums, totes and tank wagons.",
          },
          {
            name: "Wheat Germ Oil",
            description: "Wheat Germ Oil; request specifications for available grades.",
            specs: "Grade, refined/unrefined and organic status: unknown",
            packaging:
              "Not listed for this item. Packaging across the oil line ranges from bottles and jars to drums, totes and tank wagons.",
          },
        ],
      },
      {
        name: "Non-food oils and industrial ingredients",
        items: [
          {
            name: "Castor Oil USP",
            description: "Castor Oil USP for industrial or non-food applications.",
            specs: "Non-food/industrial; USP; other specifications: unknown",
            packaging:
              "Not listed for this item. Packaging across the oil line ranges from bottles and jars to drums, totes and tank wagons.",
          },
          {
            name: "Custom Non-Food Oil Blends",
            description: "Custom Non-Food Oil Blends for industrial or non-food applications.",
            specs: "Non-food/industrial; other specifications: unknown",
            packaging:
              "Not listed for this item. Packaging across the oil line ranges from bottles and jars to drums, totes and tank wagons.",
          },
          {
            name: "Fully Hydrogenated Oils (Assorted)",
            description:
              "Fully Hydrogenated Oils (Assorted) for industrial or non-food applications.",
            specs: "Non-food/industrial; other specifications: unknown",
            packaging:
              "Not listed for this item. Packaging across the oil line ranges from bottles and jars to drums, totes and tank wagons.",
          },
          {
            name: "Vegetable Glycerin USP",
            description: "Vegetable Glycerin USP for industrial or non-food applications.",
            specs: "Non-food/industrial; USP; other specifications: unknown",
            packaging:
              "Not listed for this item. Packaging across the oil line ranges from bottles and jars to drums, totes and tank wagons.",
          },
          {
            name: "High Stability Oils (Assorted)",
            description: "High Stability Oils (Assorted) for industrial or non-food applications.",
            specs: "Non-food/industrial; other specifications: unknown",
            packaging:
              "Not listed for this item. Packaging across the oil line ranges from bottles and jars to drums, totes and tank wagons.",
          },
          {
            name: "Mineral Oils (NF & USP)",
            description: "Mineral Oils (NF & USP) for industrial or non-food applications.",
            specs: "Non-food/industrial; NF & USP; other specifications: unknown",
            packaging:
              "Not listed for this item. Packaging across the oil line ranges from bottles and jars to drums, totes and tank wagons.",
          },
          {
            name: "Canola Methyl Ester",
            description: "Canola Methyl Ester for industrial or non-food applications.",
            specs: "Non-food/industrial; other specifications: unknown",
            packaging:
              "Not listed for this item. Packaging across the oil line ranges from bottles and jars to drums, totes and tank wagons.",
          },
          {
            name: "Distilled Soy Methyl Ester",
            description: "Distilled Soy Methyl Ester for industrial or non-food applications.",
            specs: "Non-food/industrial; other specifications: unknown",
            packaging:
              "Not listed for this item. Packaging across the oil line ranges from bottles and jars to drums, totes and tank wagons.",
          },
          {
            name: "Soy Methyl Ester",
            description: "Soy Methyl Ester for industrial or non-food applications.",
            specs: "Non-food/industrial; other specifications: unknown",
            packaging:
              "Not listed for this item. Packaging across the oil line ranges from bottles and jars to drums, totes and tank wagons.",
          },
          {
            name: "Rinsable Soy Methyl Ester",
            description: "Rinsable Soy Methyl Ester for industrial or non-food applications.",
            specs: "Non-food/industrial; other specifications: unknown",
            packaging:
              "Not listed for this item. Packaging across the oil line ranges from bottles and jars to drums, totes and tank wagons.",
          },
          {
            name: "Mono- and Diglycerides",
            description: "Mono- and Diglycerides for industrial or non-food applications.",
            specs: "Non-food/industrial; other specifications: unknown",
            packaging:
              "Not listed for this item. Packaging across the oil line ranges from bottles and jars to drums, totes and tank wagons.",
          },
          {
            name: "Palm Emulsifier",
            description: "Palm Emulsifier for industrial or non-food applications.",
            specs: "Non-food/industrial; other specifications: unknown",
            packaging:
              "Not listed for this item. Packaging across the oil line ranges from bottles and jars to drums, totes and tank wagons.",
          },
          {
            name: "Propylene Glycol",
            description: "Propylene Glycol for industrial or non-food applications.",
            specs: "Non-food/industrial; other specifications: unknown",
            packaging:
              "Not listed for this item. Packaging across the oil line ranges from bottles and jars to drums, totes and tank wagons.",
          },
          {
            name: "Pan Release (Assorted)",
            description: "Pan Release (Assorted) for industrial or non-food applications.",
            specs: "Non-food/industrial; other specifications: unknown",
            packaging:
              "Not listed for this item. Packaging across the oil line ranges from bottles and jars to drums, totes and tank wagons.",
          },
          {
            name: "Tocopherol",
            description: "Tocopherol for industrial or non-food applications.",
            specs: "Non-food/industrial; other specifications: unknown",
            packaging:
              "Not listed for this item. Packaging across the oil line ranges from bottles and jars to drums, totes and tank wagons.",
          },
          {
            name: "Sunflower Lecithin (Assorted)",
            description: "Sunflower Lecithin (Assorted) for industrial or non-food applications.",
            specs: "Non-food/industrial; other specifications: unknown",
            packaging:
              "Not listed for this item. Packaging across the oil line ranges from bottles and jars to drums, totes and tank wagons.",
          },
          {
            name: "Soybean Lecithin (Assorted)",
            description: "Soybean Lecithin (Assorted) for industrial or non-food applications.",
            specs: "Non-food/industrial; other specifications: unknown",
            packaging:
              "Not listed for this item. Packaging across the oil line ranges from bottles and jars to drums, totes and tank wagons.",
          },
        ],
      },
      {
        name: "Custom blends and specialty lines",
        items: [
          {
            name: "Custom Oil Blends",
            description: "Oil blends made to customer specifications.",
            specs: "Custom formulations; can accommodate requirements such as vegan or Non-GMO",
            packaging: "Not listed",
          },
          {
            name: "Non-GMO Creamy Liquid Vegetable Frying Shortening",
            description: "Pourable vegetable frying shortening made with non-GMO ingredients.",
            specs: "100% vegetable; creamy liquid; Non-GMO; made without major food allergens",
            packaging: "Not listed",
          },
          {
            name: "Non-GMO High-Smoke-Point Oil",
            description: "Non-GMO cooking oil with a high smoke point.",
            specs: "Non-GMO; high smoke point; exact oil type unknown",
            packaging: "Retail sizes; 35 lb box",
          },
          {
            name: "Soybean Oil, Zero Trans Fat per Serving",
            description: "Foodservice soybean oil with zero grams of trans fat per serving.",
            specs: "100% soybean oil; zero grams trans fat per serving",
            packaging: "Commercial foodservice packaging; sizes unknown",
          },
          {
            name: "Private-Label Oil Packaging",
            description: "Private-label packaging for oils and shortenings.",
            specs: "Private labeling",
            packaging: "Various bottle sizes; details unknown",
          },
        ],
      },
      {
        name: "Dressings, dips and sauces",
        items: [
          {
            name: "Smoky BBQ Sauce",
            description: "Smoky BBQ Sauce.",
            specs:
              "made in a nut- and gluten-free facility; Non-GMO, organic and clean-label options available across the line",
            packaging:
              "Gallon containers and cups are listed for this group; exact packs for this item are not listed",
          },
          {
            name: "Louisiana-Style Hot Sauce",
            description: "Louisiana-Style Hot Sauce.",
            specs:
              "made in a nut- and gluten-free facility; Non-GMO, organic and clean-label options available across the line",
            packaging:
              "Gallon containers and cups are listed for this group; exact packs for this item are not listed",
          },
          {
            name: "Traditional Mayo",
            description: "Traditional Mayo.",
            specs:
              "made in a nut- and gluten-free facility; Non-GMO, organic and clean-label options available across the line",
            packaging:
              "Gallon containers and cups are listed for this group; exact packs for this item are not listed",
          },
          {
            name: "Spicy Sriracha Ranch",
            description: "Spicy Sriracha Ranch.",
            specs:
              "made in a nut- and gluten-free facility; Non-GMO, organic and clean-label options available across the line",
            packaging:
              "Gallon containers and cups are listed for this group; exact packs for this item are not listed",
          },
          {
            name: "Avocado Lime",
            description: "Avocado Lime.",
            specs:
              "made in a nut- and gluten-free facility; Non-GMO, organic and clean-label options available across the line",
            packaging:
              "Gallon containers and cups are listed for this group; exact packs for this item are not listed",
          },
        ],
      },
    ],
  },
];
