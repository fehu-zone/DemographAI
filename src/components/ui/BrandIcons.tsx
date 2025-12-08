import { cn } from "@/lib/utils";

interface IconProps extends React.HTMLAttributes<HTMLDivElement> {
    className?: string;
}

/**
 * Premium Text Icon Component
 * Renders strict geometric typography to simulate a logo.
 */
const TextIcon = ({ text, className, ...props }: IconProps & { text: string }) => (
    <div
        className={cn("flex items-center justify-center w-full h-full select-none", className)}
        {...props}
    >
        <span className="font-mono font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-white via-neutral-200 to-neutral-400 drop-shadow-[0_2px_10px_rgba(255,255,255,0.1)] text-[22px] md:text-[32px] leading-none transform transition-transform duration-300 group-hover:scale-110 group-hover:from-brand-cyan group-hover:to-cyan-200">
            {text}
        </span>
    </div>
);

export const BrandIcons = {
    NextJS: (props: IconProps) => <TextIcon text="NEXT" {...props} />,
    React: (props: IconProps) => <TextIcon text="RCT" {...props} />,
    Tailwind: (props: IconProps) => <TextIcon text="CSS" {...props} />,
    TypeScript: (props: IconProps) => <TextIcon text="TS" {...props} />,
    Postgres: (props: IconProps) => <TextIcon text="SQL" {...props} />,
    Redis: (props: IconProps) => <TextIcon text="RDS" {...props} />,
    Docker: (props: IconProps) => <TextIcon text="DCK" {...props} />,
    Prisma: (props: IconProps) => <TextIcon text="PRS" {...props} />,
    Puppeteer: (props: IconProps) => <TextIcon text="PTR" {...props} />,
    NodeJS: (props: IconProps) => <TextIcon text="NODE" {...props} />,
    Shadcn: (props: IconProps) => <TextIcon text="UI" {...props} />,
    Cheerio: (props: IconProps) => <TextIcon text="CHRO" {...props} />,
    BullMQ: (props: IconProps) => <TextIcon text="BULL" {...props} />,
    TanStackQuery: (props: IconProps) => <TextIcon text="QRY" {...props} />,
};
