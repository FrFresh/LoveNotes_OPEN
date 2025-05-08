import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import ImageCard from './ImageCard';

export default function CarePhotoGallery() {
  const [activeIndex, setActiveIndex] = useState(0);
  
  // Using public folder paths to images
  const images = [
    { src: "/care_photos/IMG_5140.JPG", alt: "Holding hands", title: "Compassionate Care" },
    { src: "/care_photos/elderly_care_wheelchair.jpg", alt: "Caregiver with elderly patient in wheelchair", title: "Mobility Assistance" },
    { src: "/care_photos/physical_therapy.jpg", alt: "Physical therapy session", title: "Physical Therapy" },
    { src: "/care_photos/family_support.jpg", alt: "Family showing support", title: "Family Support" },
    { src: "/care_photos/outdoor_activities.jpg", alt: "Outdoor activities for elderly", title: "Recreational Activities" }
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-xl">Care Moments</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          {images.map((image, index) => (
            <div key={index} className="space-y-2">
              <ImageCard 
                src={image.src}
                alt={image.alt}
                className="h-44 md:h-48 xl:h-52 aspect-[4/3] overflow-hidden"
              />
              <h3 className="text-center font-medium text-sm">{image.title}</h3>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}