import { HeroSection } from '@/app/components/HeroSection';
import { MediaHub } from '@/app/components/MediaHub';
import { MissionStatement } from '@/app/components/MissionStatement';
import { CulturalStories } from '@/app/components/CulturalStories';
import { Newsletter } from '@/app/components/Newsletter';

interface HomePageProps {
  mediaHubRef: React.RefObject<HTMLDivElement>;
}

export function HomePage({ mediaHubRef }: HomePageProps) {
  const scrollToMediaHub = () => {
    mediaHubRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <HeroSection onWatchPodcast={scrollToMediaHub} />
      <div ref={mediaHubRef}>
        <MediaHub />
      </div>
      <MissionStatement />
      <CulturalStories />
      <Newsletter />
    </>
  );
}