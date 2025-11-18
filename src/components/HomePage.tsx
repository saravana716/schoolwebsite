import { SchoolImageSwiper } from './SchoolImageSwiper';
import { AboutUsHomeSection } from './AboutUsHomeSection';
import { WhyChooseSection } from './WhyChooseSection';
import { RecentClicksSection } from './RecentClicksSection';
import OurPrograms  from './OurPrograms';
import VideoPlayer from './VideoPlayer';
export function HomePage() {
  return (
    <div>
      {/* Fullscreen Image Swiper */}
      <SchoolImageSwiper />
      
      {/* About Us Section */}
      <AboutUsHomeSection />
      <OurPrograms />
      {/* Why Choose Section */}
      <WhyChooseSection />
      <VideoPlayer />
      {/* Recent Clicks Section */}
      <RecentClicksSection />
       <div className="w-full mt-12 mb-0">
    <div className="w-full px-0">
      <iframe 
        src="https://www.google.com/maps/embed?pb=!1m16!1m12!1m3!1d14995.664831250882!2d80.01414329625625!3d12.793624650087839!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!2m1!1sNH-3%2C%20Silapathikaram%20Street%2C%20Maraimalai%20Nagar%2C%20%20Chennai%20-%20603209!5e1!3m2!1sen!2sin!4v1763209773886!5m2!1sen!2sin" 
        width="100%" 
        height="450" 
        style={{ border: 0 }} 
        allowFullScreen 
        loading="lazy" 
        referrerPolicy="no-referrer-when-downgrade"
        className="block"
      />
    </div>
  </div>
    </div>
  );
}