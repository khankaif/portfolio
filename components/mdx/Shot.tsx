import Image from "next/image";
import Figure from "@/components/mdx/Figure";

/**
 * A real screenshot. Files live in public/projects/.
 *
 * <Shot src="/projects/univdiam-order.png" width={2400} height={1500}
 *       title="One order, start to finish"
 *       url="app.univdiam.com/orders/1042"
 *       alt="CAD revisions beside the conversation."
 *       caption="The retailer portal · app.univdiam.com" />
 */
export default function Shot({
    src,
    alt,
    width,
    height,
    title,
    url,
    caption,
}: {
    src: string;
    alt: string;
    width: number;
    height: number;
    title?: string;
    /** Shown as mono metadata in the header, the way a plate names its source. */
    url?: string;
    caption?: React.ReactNode;
}) {
    return (
        <Figure
            flush
            title={title}
            meta={url && <span className="font-mono text-micro text-muted-foreground">{url}</span>}
            caption={caption}
        >
            <Image src={src} alt={alt} width={width} height={height} className="w-full h-auto" />
        </Figure>
    );
}
