type Product = {
    id: number;
    name: string;
    description: string;
    src: string;
    colors?: string[]
}

export const products: Product[] = [
    {
        id: 1,
        name: "Apron",
        description: "A durable and comfortable apron for chefs.",
        src: "/images/apron.png"
    },
    {
        id: 2,
        name: "Chef's Hat",
        description: "A classic chef's hat for professional kitchens.",
        src: "/images/chefs-hat.png"
    },
    {
        id: 3,
        name: "Hard Hat",
        description: "Protective hard hat for construction work.",
        src: "/images/hard-hat.png"
    },
    {
        id: 4,
        name: "Knitted Gloves",
        description: "Warm knitted gloves for cold environments.",
        src: "/images/knitted-gloves.png"
    },
    {
        id: 5,
        name: "Leather Gloves",
        description: "Durable leather gloves for industrial use.",
        src: "/images/leather-gloves.png"
    },
    {
        id: 6,
        name: "Officer's Pants",
        description: "Formal officer's pants for uniform wear.",
        src: "/images/officers-pants.png"
    },
    {
        id: 7,
        name: "Safety Goggles",
        description: "Protective goggles for eye safety in hazardous environments.",
        src: "/images/safety-goggles.png"
    },
    {
        id: 8,
        name: "Safety Shoes High",
        description: "High-top safety shoes for added ankle protection.",
        src: "/images/safety-shoes-high.png"
    },
    {
        id: 9,
        name: "Safety Shoes Low",
        description: "Low-top safety shoes for everyday wear.",
        src: "/images/safety-shoes-low.png"
    },
    {
        id: 10,
        name: "Safety Vest",
        description: "High-visibility safety vest for worksite safety.",
        src: "/images/safety-vest.png"
    },
    {
        id: 11,
        name: "Shoulder Board",
        description: "Officer's shoulder board for uniform identification.",
        src: "/images/shoulder-board.png"
    },
    {
        id: 12,
        name: "Winter Jacket Parka",
        description: "Heavy-duty parka for winter conditions.",
        src: "/images/winter-jacket-parka.png"
    },
    {
        id: 13,
        name: "Officer's Pants Brown",
        description: "Formal officer's pants in brown.",
        src: "/images/officers-pants-brown.png"
    },
    {
        id: 14,
        name: "Officer's Uniform",
        description: "Complete officer's uniform set.",
        src: "/images/officers-uniform.png"
    },
    {
        id: 15,
        name: "Coveralls",
        description: "Full-body coveralls for industrial work.",
        src: "/images/cover-alls.png",
        colors: ["blue", "orange"]
    },
    {
        id: 16,
        name: "Cook Polo",
        description: "Comfortable polo shirt for kitchen staff.",
        src: "/images/cook-polo.png"
    },
    {
        id: 17,
        name: "Officer's Uniform Brown",
        description: "Complete officer's uniform set in brown.",
        src: "/images/officers-uniform-brown.png"
    },
    {
        id: 18,
        name: "Work Pants",
        description: "Durable work pants for heavy-duty tasks.",
        src: "/images/work-pants.png"
    },
    {
        id: 19,
        name: "Checkered Pants",
        description: "Checkered pants for chefs and kitchen staff.",
        src: "/images/checkered-pants.png"
    },
];
