export interface Sponsor {
    id: string;
    name: string;
    logo: string;
    description: string;
    longDescription: string;
    website: string;
}

export const sponsors: Sponsor[] = [
    {
        id: "cineguru",
        name: "CineGuru",
        logo: "/assets/sponsors/cineguru.webp",
        description: "Shaping a more intelligent and sustainable world.",
        longDescription: "From zero-waste initiatives to large-scale public campaigns, CineGuru’s creative infrastructure has helped global brands inspire real social impact. By supporting Demograph-AI, CineGuru extends this vision to a new frontier—where population intelligence, ecological awareness, and transparent data forecasting meet. Together, we amplify a single mission: a future where every insight contributes to a cleaner, smarter, and more responsible planet.",
        website: "https://cineguru.com"
    },
    {
        id: "gmr",
        name: "GMR Engineering & Energy",
        logo: "/assets/sponsors/gmr-white.webp",
        description: "Powering a cleaner and more resilient world.",
        longDescription: "From large-scale solar power plants to next-generation renewable infrastructures, GMR turns sunlight into long-term ecological value. By supporting Demograph-AI, GMR elevates this mission into the realm of population intelligence—where energy planning, demographic foresight, and sustainable development align. Together, we move toward a future where every kilowatt and every insight work in harmony for a smarter planet.",
        website: "https://gmr.com"
    }
];
