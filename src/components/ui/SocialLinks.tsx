import { Github, Linkedin, Globe } from "lucide-react";
import { SocialIcon } from "./SocialIcon";
import { cn } from "@/lib/utils";

interface SocialLinksProps {
    className?: string;
}

export function SocialLinks({ className }: SocialLinksProps) {
    return (
        <div className={cn("flex items-center justify-center gap-8", className)}>
            <SocialIcon
                href="https://github.com/fehu-zone/DemographAI"
                icon={<Github className="w-5 h-5" />}
            />
            <SocialIcon
                href="https://www.linkedin.com/in/ahmetkaradas/"
                icon={<Linkedin className="w-5 h-5" />}
            />
            <SocialIcon
                href="https://ahmetkaradas.site/"
                icon={<Globe className="w-5 h-5" />}
            />
        </div>
    );
}
