
const ecoData = {
    factory: {
        name: "GreenWeave Industries",
        location: "Maharashtra, India",
        industry: "Textile Manufacturing",
        employees: 120,
        production: 10000
    },

    resources: {
        electricity: 15000,
        water: 500000,
        fuel: 2000,
        chemicals: 1500,
        solidWaste: 800,
        recycledWaste: 500,
        wastewater: 350000
    },

    emissions: {
        electricity: 10500,
        gridFactor: 0.70
    },

    waste: [
        { name: "Fabric", amount: 300 },
        { name: "Paper", amount: 100 },
        { name: "Plastic", amount: 100 },
        { name: "Organic", amount: 100 },
        { name: "Other", amount: 200 }
    ],

    wastewaterQuality: [
        { parameter: "pH", value: "7.2", unit: "", status: "Normal" },
        { parameter: "COD", value: "180", unit: "mg/L", status: "Review" },
        { parameter: "BOD", value: "30", unit: "mg/L", status: "Review" },
        { parameter: "TSS", value: "40", unit: "mg/L", status: "Review" }
    ],

    achievements: [
        "Water Saver",
        "Waste Champion",
        "Green Innovator"
    ],

    factories: [
        {
            name: "GreenWeave Industries",
            location: "Maharashtra",
            industry: "Textile",
            description: "Working towards responsible textile manufacturing."
        },
        {
            name: "Sunrise Textiles",
            location: "Gujarat",
            industry: "Textile",
            description: "Exploring resource-efficient production."
        },
        {
            name: "EcoFiber Mills",
            location: "Tamil Nadu",
            industry: "Textile",
            description: "Focused on material recovery and recycling."
        }
    ]
};
