import { useState, useEffect } from 'react'
import { X, Calendar } from 'lucide-react'
import { TopHeader } from '../components/TopHeader'
import logoImage from '../assets/2.png'
import { fetchHomePageBanner } from '../utils/homePageService'
import { Header } from '../components/Header'
import { HomePage } from '../components/HomePage'
import { AboutSection } from '../components/AboutSection'
import { InfrastructureSection } from '../components/InfrastructureSection'
import { AcademicsSection } from '../components/AcademicsSection'
import { AdmissionFormSection } from '../components/AdmissionFormSection'
import { GallerySection } from '../components/GallerySection'
import { CareerSection } from '../components/CareerSection'
import { ContactFormSection } from '../components/ContactFormSection'
import { HeadAdministrationSection } from '../components/HeadAdministrationSection'
import { OurFacultySection } from '../components/OurFacultySection'
import { CenterDirectorSection } from '../components/CenterDirectorSection'
import { FounderMessageSection } from '../components/FounderMessageSection'
import { NewFooter } from '../components/NewFooter'
import { ScrollToTop } from '../components/ScrollToTop'
import { WhatsAppFloat } from '../components/WhatsAppFloat'

// Admission Modal Component
const AdmissionModal = ({ isOpen, onClose, onApplyNow }: {
  isOpen: boolean;
  onClose: () => void;
  onApplyNow: () => void;
}) => {
  const [bannerUrl, setBannerUrl] = useState<string | null>(null);
  const [isLoadingBanner, setIsLoadingBanner] = useState(true);

  useEffect(() => {
    const loadBanner = async () => {
      try {
        setIsLoadingBanner(true);
        const bannerData = await fetchHomePageBanner();
        if (bannerData && bannerData.url) {
          setBannerUrl(bannerData.url);
        }
      } catch (error) {
        console.error('Error loading banner:', error);
      } finally {
        setIsLoadingBanner(false);
      }
    };

    if (isOpen) {
      loadBanner();
    }
  }, [isOpen]);

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      ></div>
      
      {/* Modal */}
      <div className="relative bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto animate-scale-in">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-10 h-10 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center text-gray-600 hover:text-gray-800 hover:bg-white transition-all"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Banner Image */}
        <div className="relative bg-gradient-to-r from-orange-100 via-orange-50 to-orange-100 flex items-center justify-center pt-10 pb-4 px-8 mt-5">
          <div className="relative z-10 w-full">
            {/* School Logo and Name - Horizontal Layout */}
            <div className="flex items-center justify-center mt-5">
              <div className="mr-4 flex-shrink-0">
                <img 
                  src={logoImage} 
                  alt="Pranav Global School Logo" 
                  className="w-16 h-16 object-contain"
                />
              </div>
              <div className="text-left">
                <h1 className="text-2xl font-bold text-primary">Pranav Global School</h1>
                <p className="text-sm text-destructive font-semibold">EDUCATE.EMPOWER.EXCEL</p>
              </div>
            </div>
            
            
          </div>
        </div>

        {/* Content */}
        <div className="p-8">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-teal-800 mb-4">
              🌟 Join Pranav Global School Family
            </h3>
            <p className="text-gray-600 leading-relaxed mb-6">
              Applications are now open for admission to Pranav Global School. Join us for world-class education 
              that empowers students to excel in academics, character, and life skills.
            </p>
          </div>

          {/* Benefits Grid */}
          <div className="grid grid-cols-2 gap-4 mb-8">
            {[
              { icon: "🏆", text: "Excellence in Education" },
              { icon: "👨‍🏫", text: "Experienced Faculty" },
              { icon: "🌟", text: "Holistic Development" },
              { icon: "🏫", text: "Modern Infrastructure" }
            ].map((benefit, index) => (
              <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                <span className="text-2xl">{benefit.icon}</span>
                <span className="font-medium text-gray-700">{benefit.text}</span>
              </div>
            ))}
          </div>

          {/* CTA Section */}
          <div className="bg-gradient-to-r from-orange-50 to-teal-50 rounded-2xl p-6 text-center border-2 border-orange-100">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <Calendar className="w-5 h-5 text-teal-600" />
              <span className="text-sm font-medium text-gray-600">Limited Seats Available - Apply Today!</span>
            </div>
            
            <div className="space-y-4">
              <button
                onClick={onApplyNow}
                className="w-full bg-gradient-to-r from-teal-600 to-teal-800 text-black py-4 px-8 rounded-full font-bold text-lg hover:from-teal-700 hover:to-teal-900 transition-all transform hover:scale-105 shadow-lg"
              >
                Apply for Admission - Join Pranav Global School!
                {/* <ChevronRight className="w-5 h-5 ml-2 inline" /> */}
              </button>
              
              <button
                onClick={onClose}
                className="w-full text-gray-600 py-2 hover:text-gray-800 transition-colors"
              >
                Maybe Later
              </button>
            </div>
          </div>

          {/* Banner Image */}
          {!isLoadingBanner && bannerUrl && (
            <div className="mt-6 w-full">
              <img 
                src={bannerUrl} 
                alt="Pranav Global School Banner" 
                className="w-full h-40 object-cover rounded-lg"
              />
            </div>
          )}
        </div>
      </div>

      {/* Custom CSS for animations */}
      <style>{`
        @keyframes scale-in {
          0% {
            opacity: 0;
            transform: scale(0.9);
          }
          100% {
            opacity: 1;
            transform: scale(1);
          }
        }
        
        .animate-scale-in {
          animation: scale-in 0.3s ease-out;
        }
      `}</style>
    </div>
  )
}

export default function App() {
  const [currentPage, setCurrentPage] = useState('home')
  const [showAdmissionModal, setShowAdmissionModal] = useState(false)

  // Show modal after 3 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowAdmissionModal(true)
    }, 3000)

    return () => clearTimeout(timer)
  }, [])

  const handleNavigation = (page: string) => {
    setCurrentPage(page)
  }

  const handleApplyNow = () => {
    setShowAdmissionModal(false)
    setCurrentPage('admission')
  }

  const handleCloseModal = () => {
    setShowAdmissionModal(false)
  }

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage />
      case 'about':
        return <AboutSection />
      case 'infrastructure':
        return <InfrastructureSection />
      case 'academic':
        return <AcademicsSection />
      case 'admission':
        return <AdmissionFormSection />
      case 'gallery':
        return <GallerySection />
      case 'career':
        return <CareerSection />
      case 'contact':
        return <ContactFormSection />
       case 'founder-message':
      return <FounderMessageSection onNavigate={handleNavigation} />   
    case 'center-director':
      return <CenterDirectorSection onNavigate={handleNavigation}/> 
    case 'head-administration':
      return <HeadAdministrationSection onNavigate={handleNavigation}/>
    case 'our-faculty':
      return <OurFacultySection onNavigate={handleNavigation}/>   
      default:
        return <HomePage />
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <TopHeader onNavigate={handleNavigation} />
      <Header currentPage={currentPage} onNavigate={handleNavigation} />
      <main>
        {renderCurrentPage()}
      </main>
      <NewFooter onNavigate={handleNavigation} />
      <ScrollToTop />
      <WhatsAppFloat />
      
      {/* Admission Modal */}
      <AdmissionModal 
        isOpen={showAdmissionModal}
        onClose={handleCloseModal}
        onApplyNow={handleApplyNow}
      />
    </div>
  )
}