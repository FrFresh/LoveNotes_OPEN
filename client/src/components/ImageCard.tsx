import { Card, CardContent } from "@/components/ui/card";

interface ImageCardProps {
  src: string;
  alt: string;
  className?: string;
}

export default function ImageCard({ src, alt, className = "" }: ImageCardProps) {
  return (
    <Card className={`overflow-hidden ${className}`}>
      <CardContent className="p-0 relative" style={{ paddingBottom: '75%' }}>
        <img
          src={src}
          alt={alt}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 hover:scale-105"
        />
      </CardContent>
    </Card>
  );
}