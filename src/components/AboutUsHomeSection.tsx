import { ImageWithFallback } from "./figma/ImageWithFallback";
import di from "../assets/di.jpg";
import di1 from "../assets/pilo.jpg";
export function AboutUsHomeSection() {
  return (
    <section className="py-20 bg-background">
      <div className="full mx-auto px-0 sm:px-0 lg:px-0" style={{backgroundColor:"#ffe8d9",paddingBottom:"60px",
       

      }}>
        {/* Header */}
        <div className="text-center mb-16 py-4 px-8" style={{backgroundColor:"#ffe8d9"}}>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Welcome to Pranav Global School
          </h2>
          <p className="text-lg font-normal text-muted-foreground max-w-5.5xl mx-auto">
            At Pranav Preschool and Daycare, we are dedicated to creating a
            nurturing and stimulating environment where children grow into
            confident, compassionate, and responsible individuals. Our approach
            focuses on holistic development - fostering intellectual, emotional,
            social, and physical growth - while encouraging curiosity,
            creativity, and independent thinking.
          </p>
        </div>

        {/* Content Grid - 3 sections with alternating layout */}
        <div className="space-y-20 lg: px-8">
          {/* Section 1: Image Left, Content Right */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <ImageWithFallback
                src={di}
                alt="Modern School Campus"
                className="w-full h-96 object-cover rounded-2xl shadow-lg"
              />
            </div>
            <div className="order-1 lg:order-2 bg-muted/50 p-8 rounded-2xl" style={{
              background: "white",
              borderRadius: "16px",
              boxShadow: "0 4px 30px rgba(0, 0, 0, 0.1)",
              backdropFilter: "blur(0px)",
              WebkitBackdropFilter: "blur(0px)",
              border: "1px solid rgba(255, 255, 255, 1)"
            }}>
                <h3 className="text-3xl font-bold text-primary mb-6">
                Discover Student Life at Pranav global School
              </h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                At Pranav Global School, students enjoy a balanced life that
                combines learning, values, and personal growth. The school
                encourages creativity and teamwork through sports, arts, and
                various activities, while celebrating each student’s
                achievements. With a safe and supportive campus, children are
                guided to become confident, responsible, and
                future-ready individuals.
              </p>
              {/* <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-secondary rounded-full"></div>
                  <span className="text-foreground">CBSE Affiliated Institution</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-secondary rounded-full"></div>
                  <span className="text-foreground">State-of-the-art Infrastructure</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-secondary rounded-full"></div>
                  <span className="text-foreground">Experienced Faculty</span>
                </div>
              </div> */}
            </div>
          </div>

          {/* Section 2: Content Left, Image Right */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center" >
            <div className="bg-accent/10 p-8 rounded-2xl" style={{
                            background: "white",

              borderRadius: "16px",
              boxShadow: "0 4px 30px rgba(0, 0, 0, 0.1)",
              backdropFilter: "blur(0px)",
              WebkitBackdropFilter: "blur(0px)",
              border: "1px solid rgba(255, 255, 255, 1)"
            }}>
              <h3 className="text-3xl font-bold text-primary mb-6">
                Our Philosophy
              </h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                At Pranav Global School, we believe that education is a
                collaborative journey between students, teachers, and parents.
                Our philosophy is rooted in the conviction that every child
                possesses unique talents and a boundless capacity for growth. We
                are committed to fostering a love for learning, encouraging
                intellectual curiosity, and instilling values of integrity,
                respect, and responsibility.
              </p>
              {/* <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-destructive rounded-full"></div>
                  <span className="text-foreground">Character Building Programs</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-destructive rounded-full"></div>
                  <span className="text-foreground">Leadership Development</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-destructive rounded-full"></div>
                  <span className="text-foreground">Community Service</span>
                </div>
              </div> */}
            </div>
            <div>
              <ImageWithFallback
              src={di}
                alt="Students Studying"
                className="w-full h-96 object-cover rounded-2xl shadow-lg"
              />
            </div>
          </div>

          {/* Section 3: Image Left, Content Right */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1565402161570-7ca09ba499f3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2hvb2wlMjBwbGF5Z3JvdW5kJTIwY2hpbGRyZW58ZW58MXx8fHwxNzU2ODMxMzYyfDA&ixlib=rb-4.1.0&q=80&w=600&h=400"
                alt="Students Playing"
                className="w-full h-96 object-cover rounded-2xl shadow-lg"
              />
            </div>
            <div className="order-1 lg:order-2 bg-primary/5 p-8 rounded-2xl" style={{
              background: "white",
              borderRadius: "16px",
              boxShadow: "0 4px 30px rgba(0, 0, 0, 0.1)",
              backdropFilter: "blur(0px)",
              WebkitBackdropFilter: "blur(0px)",
              border: "1px solid rgba(255, 255, 255, 1)"
            }}>
              <h3 className="text-3xl font-bold text-primary mb-6">
                Innovation & Future Ready
              </h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Embracing technology and innovation, we prepare our students for
                the challenges of tomorrow. Our modern approach to education
                ensures students are equipped with 21st-century skills and
                global competencies.
              </p>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-accent rounded-full"></div>
                  <span className="text-foreground">
                    Digital Learning Platforms
                  </span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-accent rounded-full"></div>
                  <span className="text-foreground">STEM Education Focus</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-accent rounded-full"></div>
                  <span className="text-foreground">Global Partnerships</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
