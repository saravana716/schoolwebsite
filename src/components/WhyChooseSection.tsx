// import { Award, Users, GraduationCap,Globe, BookOpen, Trophy} from 'lucide-react';
// import { Card, CardContent } from './ui/card';

// export function WhyChooseSection() {
//   const reasons = [
//     {
//       icon: Award,
//       title: "Child-Centric Learning",
//       description: "Our curriculum is designed around each child’s needs, interests, and developmental milestones. Learning is inquiry-based, hands-on, and joyful, fostering curiosity and a love for exploration.",
//       // stats: "98% College Acceptance"
//     },
//     {
//       icon: Users,
//       title: "Qualified & Caring Faculty",
//       description: "We focus on the physical, cognitive, social, emotional, and creative growth of each child. From indoor and outdoor play to music, art, and dance, we nurture multiple intelligences and talents.",
//       // stats: "12:1 Student Ratio"
//     },  
//     {
//       icon: Trophy,
//       title: "Holistic Development",
//       description: "We focus on the physical, cognitive, social, emotional, and creative growth of each child. From indoor and outdoor play to music, art, and dance, we nurture multiple intelligences and talents.",
//       // stats: "50+ Championships Won"
//     },
//     {
//       icon: GraduationCap,
//       title: "Safe & World-Class Infrastructure",
//       description: "Our campus features spacious, air-conditioned classrooms, anti-skid flooring, safety doors, themed learning spaces, an indoor play area, dance studio, swimming pool, and thoughtfully designed dining and recreational areas. Every facility prioritizes safety, comfort, and enrichment",
//       // stats: "95% Advanced Degrees"
//     },
//     {
//       icon: Globe,
//       title: "Strong Values & Community Partnership",
//       description: "We instill respect, empathy, responsibility, and collaboration from the earliest years, and actively involve parents as partners in their child’s learning journey.",
//       // stats: "25+ Countries Represented"
//     },
//     {
//       icon: BookOpen,
//       title: "Early Foundation for Lifelong Learning",
//       description: "At Pranav Global School, we don’t just prepare children for the next grade — we cultivate confidence, creativity, resilience, and a love for learning that lasts a lifetime.",
//       // stats: "100+ Course Offerings"
//     },
    
   
//   ];

//   return (
//     <section className="py-0 bg-background">
//       <div className="full mx-auto px-8 sm:px-6 lg:px-8">
//         {/* Header */}
//         <div className="text-center mb-16">
//           <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
//             Why Choose Pranav Global School?
//           </h2>
//           <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
// Choosing the right early learning environment is one of the most important decisions for your child’s development. At Pranav Global School – Early Years, we provide a nurturing, safe, and stimulating environment where every child is encouraged to explore, create, and grow at their own pace.
//           </p>
//         </div>

//         {/* Reasons Grid */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-0">
//           {reasons.map((reason, index) => (
//             <Card key={index} className="group hover:shadow-xl transition-all duration-300 border-0 bg-card hover:-translate-y-1">
//               <CardContent className="p-6 text-center">
//                 <div className="w-16 h-16 mx-auto mb-4 bg-secondary/10 rounded-2xl flex items-center justify-center group-hover:bg-secondary/20 transition-colors">
//                   <reason.icon className="h-8 w-8 text-secondary" />
//                 </div>
//                 <h3 className="font-semibold text-foreground mb-3">{reason.title}</h3>
//                 <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
//                   {reason.description}
//                 </p>
//                 <div className="bg-muted/50 rounded-lg py-2 px-3">
//                   <span className="text-secondary font-medium text-sm">{reason.stats}</span>
//                 </div>
//               </CardContent>
//             </Card>
//           ))}
//         </div>
//         <div className="text-center mb-16">
          
//           <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
// Choosing Pranav Global School – Early Years means giving your child a safe, inspiring, and enriching start to their educational journey, where every day is an opportunity to discover, grow, and flourish.
//           </p>
//         </div>

//         {/* Call to Action */}
//         {/* <div className="text-center bg-muted/30 rounded-2xl p-12">
//           <h3 className="text-3xl font-bold text-foreground mb-4">
//             Ready to Join Our Community?
//           </h3>
//           <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
//             Experience the Pranav Global School difference. Schedule a campus tour and 
//             see firsthand how we're preparing students for success in college and beyond.
//           </p>
//           <div className="flex flex-col sm:flex-row gap-4 justify-center">
//             <button className="bg-secondary hover:bg-secondary/90 text-white px-8 py-3 rounded-lg font-medium transition-colors">
//               Schedule a Tour
//             </button>
//             <button className="border border-secondary text-secondary hover:bg-secondary/10 px-8 py-3 rounded-lg font-medium transition-colors">
//               Download Brochure
//             </button>
//           </div>
//         </div> */}


//       </div>
//     </section>
//   );
// }


import React from 'react';
import { Award, Users, GraduationCap, Globe, BookOpen, Trophy } from 'lucide-react';
import { Card, CardContent } from './ui/card';

export function WhyChooseSection() {
  const reasons = [
    {
      icon: Award,
      title: "Child-Centric Learning",
      description: (
        <>
          Our curriculum is designed around each child’s needs, interests, and developmental milestones. Learning is inquiry-based, hands-on, and joyful, fostering curiosity and a love for exploration.
        </>
      ),
    },
    {
      icon: Users,
      title: "Qualified & Caring Faculty",
      description: (
        <>
          All our teachers are <strong>ECCEd-trained</strong>, with additional training in <strong>Phonics and Pre-School Education</strong>. They are attentive, loving, and skilled at creating environments where children feel safe, heard, and inspired.
        </>
      ),
    },
    {
      icon: Trophy,
      title: "Holistic Development",
      description: (
        <>
          We focus on the <strong>physical, cognitive, social, emotional, and creative growth</strong> of each child. From indoor and outdoor play to music, art, and dance, we nurture multiple intelligences and talents.
        </>
      ),
    },
    {
      icon: GraduationCap,
      title: "Safe & World-Class Infrastructure",
      description: (
        <>
          Our campus features <strong>spacious, air-conditioned classrooms, anti-skid flooring, safety doors, themed learning spaces, an indoor play area, dance studio, swimming pool</strong>, and thoughtfully designed dining and recreational areas. Every facility prioritizes safety, comfort, and enrichment.
        </>
      ),
    },
    {
      icon: Globe,
      title: "Strong Values & Community Partnership",
      description: (
        <>
          We instill <strong>respect, empathy, responsibility, and collaboration</strong> from the earliest years, and actively involve parents as partners in their child’s learning journey.
        </>
      ),
    },
    {
      icon: BookOpen,
      title: "Early Foundation for Lifelong Learning",
      description: (
        <>
          At Pranav Global School, we don’t just prepare children for the next grade — we cultivate <strong>confidence, creativity, resilience, and a love for learning</strong> that lasts a lifetime.
        </>
      ),
    },
  ];

  return (
    <section className="py-0 bg-background">
      <div className="max-w-7xl mx-auto px-8 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Why Choose Pranav Global School?
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Choosing the right early learning environment is one of the most important decisions for your child’s development. At Pranav Global School – Early Years, we provide a nurturing, safe, and stimulating environment where every child is encouraged to explore, create, and grow at their own pace.
          </p>
        </div>

        {/* Reasons Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-0">
          {reasons.map((reason, index) => (
            <Card key={index} className="group hover:shadow-xl transition-all duration-300 border-0 bg-card hover:-translate-y-1" 
            style={{
              background: "#ffe8d9",
              borderRadius: "16px",
              boxShadow: "0 4px 12px 0 rgba(0, 0, 0, 0.1)",
              backdropFilter: "blur(0px)",
              WebkitBackdropFilter: "blur(0px)",  
              border: "1px solid rgba(255, 255, 255, 1)",
            }}>
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-secondary/10 rounded-2xl flex items-center justify-center group-hover:bg-secondary/20 transition-colors">
                  <reason.icon className="h-8 w-8 text-secondary" />
                </div>
                <h3 className="font-semibold text-foreground mb-3">{reason.title}</h3>
                <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                  {reason.description}
                </p>
                {/* Removed stats since they're not in image */}
                {/* <div className="bg-muted/50 rounded-lg py-2 px-3">
                  <span className="text-secondary font-medium text-sm">{reason.stats}</span>
                </div> */}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Final Paragraph */}
        <div className="text-center mt-12 mb-16">
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Choosing Pranav Global School – Early Years means giving your child a <strong>safe, inspiring, and enriching start</strong> to their educational journey, where every day is an opportunity to discover, grow, and flourish.
          </p>
        </div>

        {/* Call to Action (Commented out per your original) */}
        {/* <div className="text-center bg-muted/30 rounded-2xl p-12">
          <h3 className="text-3xl font-bold text-foreground mb-4">
            Ready to Join Our Community?
          </h3>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Experience the Pranav Global School difference. Schedule a campus tour and 
            see firsthand how we're preparing students for success in college and beyond.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-secondary hover:bg-secondary/90 text-white px-8 py-3 rounded-lg font-medium transition-colors">
              Schedule a Tour
            </button>
            <button className="border border-secondary text-secondary hover:bg-secondary/10 px-8 py-3 rounded-lg font-medium transition-colors">
              Download Brochure
            </button>
          </div>
        </div> */}

      </div>
    </section>
  );
}