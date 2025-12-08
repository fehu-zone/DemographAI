import Image from "next/image";
import Link from "next/link";

interface LogoProps {
    className?: string;
    variant?: "icon" | "full"; // icon: sadece sembol, full: sembol + yazı
}

export function Logo({ className = "", variant = "full" }: LogoProps) {
    return (
        <Link href="/" className={`relative flex items-center gap-2 ${className}`}>
            {/* Logo Image */}
            <div className="relative w-28 h-28">
                <Image
                    src="/assets/logo and favicon/logo.png"
                    alt="Demograph AI Logo"
                    fill
                    className="object-contain"
                    priority
                />
            </div>


        </Link>
    );
}
