export interface FAQItem {
    id: string;
    question: string;
    answer: string;
}

export const FAQS: FAQItem[] = [
    {
        id: "what-is",
        question: "What is Demograph?",
        answer: "Demograph is a global demographic data platform designed to provide accurate, real-time population analytics and insights. It aggregates data from multiple sources to help researchers, businesses, and policymakers make informed decisions."
    },
    {
        id: "metrics-mean",
        question: "What does Global Population Metrics mean?",
        answer: "Global Population Metrics refer to key statistical data points such as total population, growth rates, density, and age distribution collected worldwide. These metrics help identify trends and shifts in human demographics across different regions."
    },
    {
        id: "stats-worldwide",
        question: "What are Worldwide Population Stats?",
        answer: "Worldwide Population Stats encompass a broad range of data including birth rates, death rates, migration patterns, and urbanization levels on a global scale. This data is crucial for understanding the current and future state of humanity."
    },
    // Duplicate items for the 2nd column as per design mockup
    {
        id: "what-is-2",
        question: "What is Demograph?",
        answer: "Demograph is a global demographic data platform designed to provide accurate, real-time population analytics and insights. It aggregates data from multiple sources to help researchers, businesses, and policymakers make informed decisions."
    },
    {
        id: "metrics-mean-2",
        question: "What does Global Population Metrics mean?",
        answer: "Global Population Metrics refer to key statistical data points such as total population, growth rates, density, and age distribution collected worldwide. These metrics help identify trends and shifts in human demographics across different regions."
    },
    {
        id: "stats-worldwide-2",
        question: "What are Worldwide Population Stats?",
        answer: "Worldwide Population Stats encompass a broad range of data including birth rates, death rates, migration patterns, and urbanization levels on a global scale. This data is crucial for understanding the current and future state of humanity."
    }
];
