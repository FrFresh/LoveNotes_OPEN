import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import ImageCard from './ImageCard';

export default function CarePhotoGallery() {
  const [activeIndex, setActiveIndex] = useState(0);
  
  // Using relative paths to images
  const images = [
    { src: "/src/assets/IMG_5140.JPG", alt: "Holding hands", title: "Compassionate Care" },
    { src: "/src/assets/elderly_care_wheelchair.jpg", alt: "Caregiver with elderly patient in wheelchair", title: "Mobility Assistance" },
    { src: "/src/assets/physical_therapy.jpg", alt: "Physical therapy session", title: "Physical Therapy" },
    { src: "/src/assets/family_support.jpg", alt: "Family showing support", title: "Family Support" },
    { src: "/src/assets/outdoor_activities.jpg", alt: "Outdoor activities for elderly", title: "Recreational Activities" }
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-xl">Care Moments</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-4">
          {images.map((image, index) => (
            <div key={index} className="space-y-2">
              <ImageCard 
                src={image.src}
                alt={image.alt}
                className="h-48 md:h-56 xl:h-64"
              />
              <h3 className="text-center font-medium text-sm">{image.title}</h3>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}