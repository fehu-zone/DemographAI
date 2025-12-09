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
        description: "Leading the future of cinema technology.",
        longDescription: "CineGuru has been a monumental partner in our journey. Their dedication to technological advancement in the cinema industry parallels our own commitment to data transparency. We are proud to have them as a cornerstone sponsor, enabling us to deliver high-quality demographic insights to the world.",
        website: "https://cineguru.com" // Placeholder
    },
    {
        id: "gmr",
        name: "GMR Engineering & Energy",
        logo: "/assets/sponsors/gmr-white.webp",
        description: "Innovating energy solutions for a sustainable world.",
        longDescription: "GMR Engineering & Energy stands at the forefront of sustainable innovation. Their support has been instrumental in expanding our computational capabilities. Just as they engineer the future of energy, they help us engineer the future of open data.",
        website: "https://gmr.com" // Placeholder
    }
];
