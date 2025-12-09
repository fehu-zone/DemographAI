export interface NavItem {
    href: string;
    label: string;
}

export const NAVIGATION: NavItem[] = [
    { href: "/", label: "HOME" },
    { href: "/open-source", label: "OPEN SOURCE" },
    { href: "/faq", label: "FAQ" },
    { href: "/about", label: "ABOUT" },
    { href: "/sponsors", label: "SPONSORS" },
    { href: "/contact", label: "CONTACT" }
];
