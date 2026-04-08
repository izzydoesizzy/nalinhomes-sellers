import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Star, ChevronDown, ChevronUp } from "lucide-react";

const testimonials = [
  // Seller-specific testimonials
  {
    title: "Kind, Empathetic, Above & Beyond",
    name: "Michael T.",
    location: "Toronto",
    text: "I can't recommend Nalin more highly. Throughout the selling and buying process, he is kind, empathetic, patient, responsive, and diligent. He listens to our needs, walks us through options, provides us with informative analysis, and gives us the space to make decisions that we're comfortable and happy with. When we had a family emergency, he went above and beyond to help sell my condo. Nalin is an all-round good human and I would not hesitate to work with him again.",
    rating: 5,
  },
  {
    title: "Two Sales, Smart Purchase",
    name: "June Tran",
    location: "Toronto",
    text: "Nalin helped us with two sales and a purchase, and he was a pleasure to work with. He followed up with all visitors to our properties, and made them feel taken care of. He asked the right questions, and we did not overbid for our purchase. He didn't apply any pressure, and in some cases would ask questions that reigned us in from an over hasty bid. We're done with other agents now.",
    rating: 5,
  },
  {
    title: "High-Quality Tenants, Quick Results",
    name: "Peter Csenar",
    location: "Toronto",
    text: "Extremely professional individual - Nalin has helped me find tenants for the multiple buildings I manage. He has secured me high quality tenants, quickly, paying asking or above rents. Would highly recommend his services if you are looking for a new tenant or selling your home.",
    rating: 5,
  },
  // Character testimonials
  {
    title: "Head-and-Shoulders Above the Rest",
    name: "Jennifer Savage",
    location: "Toronto",
    text: "Nalin is a WONDERFUL agent!! As a property investor, I have worked with a lot of agents before. Nalin is head-and-shoulders above the rest! I was endlessly impressed by his level of professionalism, his commitment, his diligence, and his attention to detail. He is also funny and a positive person. You could not ask for a better agent to serve you.",
    rating: 5,
  },
  {
    title: "Expert Negotiator, World-Class Service",
    name: "Kirk Eaton",
    location: "Toronto",
    text: "If you are looking for an elite Realtor to help you find your next home then Nalin is your guy! Nalin is professional, highly knowledgeable and an expert negotiator while offering world-class service to his clients. He takes care of each client like they are family and truly has their best interests at heart. It is a pleasure working with Nalin in every aspect and I am so glad I have him in my corner.",
    rating: 5,
  },
  {
    title: "Patient Guidance, Trusted Agent",
    name: "Massimo Orsini",
    location: "Toronto",
    text: "Nalin is the best agent/person you'll ever work with. In full candor and transparency, Nalin is, by far, not just the most diligent agent I have ever had the pleasure to work with, but one of the most professional service providers I have worked with to date. Nalin was incredibly communicative and transparent every step of the way. At no time did I doubt that Nalin had my best interests at heart. He was patient, accommodating, and proactive in raising red flags that I would not have otherwise considered. For anyone looking for a trustworthy, reliable agent, I unequivocally recommend working with Nalin.",
    rating: 5,
  },
  {
    title: "Caring, Collaborative, Calming",
    name: "Elijah Di Gangi",
    location: "Toronto",
    text: "Nalin is the polar opposite of the stereotypical real estate agent: he's caring and considerate, responsive, collaborative, and is motivated by human connections, not commissions. His market knowledge and calming vibe helped make a stressful situation more manageable. He let us dictate the speed of the process, supporting us as needed. Once we landed a place, he didn't disappear. He continued to follow up and help out, going above the call of duty.",
    rating: 5,
  },
  {
    title: "Non-Pressured, Thoughtful Approach",
    name: "Mike Pezzi",
    location: "Toronto",
    text: "Nalin is an incredible agent! If you're fortunate enough to work with him you'll be impressed by his professionalism and thoughtfulness. His insights into the market, and his non-pressured approach make him a pleasure to work with. I could not have asked for a better agent than Nalin. I will definitely be working with him in the future, and would highly recommend his services to anyone!",
    rating: 5,
  },
  {
    title: "Above & Beyond, Perfect Match",
    name: "Radan Rusev",
    location: "Toronto",
    text: "I've worked with Nalin for years and I recommend him to anyone in the strongest terms possible. In my experience, he has always gone above and beyond for his clients. He doesn't push clients to settle and always helps them find a place they'll love and be happy living in for years. You can never go wrong if you choose him as your real estate agent.",
    rating: 5,
  },
  {
    title: "Gentleman Realtor, Detailed Care",
    name: "Luciano Veta",
    location: "Toronto",
    text: "Nalin is an absolute gentleman who was wonderful to work with. His attention to detail, care for his clients and personable nature made him a pleasure to work with. I would recommend him to anyone who is new to the market as I was. Not only was he an excellent realtor, but I now consider him a friend.",
    rating: 5,
  },
  {
    title: "No Pressure, Perfect Fit",
    name: "Jo Lee",
    location: "Toronto",
    text: "Working with Nalin was such a great experience. His expertise is evident by his professionalism and authenticity. He never led us astray and was very patient with us as we re-adjusted our expectations according to the market. We never felt pressure to purchase and he was always looking for potential listings that could be a good fit for us. Having worked with other realtors I can confidently say Nalin goes above and beyond to ensure you find the right place. He is not looking to make another sale, but find you the perfect home whatever your time line or budget is.",
    rating: 5,
  },
  {
    title: "Long Search, Honest Support",
    name: "John Davis",
    location: "Toronto",
    text: "Friendly, supportive service with your best interests in mind. Nalin was a delight to work with. He supported us through a long process, was available whenever we needed him, and was always completely honest with us. We never felt pressured to make a decision that we didn't want to, and he was often the voice of reason when we were on the verge of making bad/emotional decisions. Can't recommend highly enough.",
    rating: 5,
  },
];

export const SellerTestimonials = () => {
  const [showAll, setShowAll] = useState(false);
  const [expandedCards, setExpandedCards] = useState<Set<number>>(new Set());

  const toggleExpanded = (index: number) => {
    const newExpanded = new Set(expandedCards);
    if (newExpanded.has(index)) {
      newExpanded.delete(index);
    } else {
      newExpanded.add(index);
    }
    setExpandedCards(newExpanded);
  };

  const displayedTestimonials = showAll ? testimonials : testimonials.slice(0, 6);

  return (
    <section className="py-24 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            What My Clients Say
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Real feedback from clients and colleagues who know me best
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {displayedTestimonials.map((testimonial, index) => {
            const isExpanded = expandedCards.has(index);
            const needsExpand = testimonial.text.length > 200;

            return (
              <Card
                key={index}
                className="bg-card border-border shadow-md hover:shadow-lg transition-all hover:-translate-y-1 animate-fade-in"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <CardContent className="p-6">
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                    ))}
                  </div>
                  <h3 className="text-lg font-bold text-foreground mb-3">
                    {testimonial.title}
                  </h3>
                  <div className="mb-4">
                    <p className={`text-foreground italic ${!isExpanded && needsExpand ? 'line-clamp-4' : ''}`}>
                      "{testimonial.text}"
                    </p>
                    {needsExpand && (
                      <button
                        onClick={() => toggleExpanded(index)}
                        className="text-accent hover:text-accent/80 text-sm font-medium mt-2 flex items-center gap-1"
                      >
                        {isExpanded ? (
                          <>Show Less <ChevronUp className="w-4 h-4" /></>
                        ) : (
                          <>Read More <ChevronDown className="w-4 h-4" /></>
                        )}
                      </button>
                    )}
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">
                      {testimonial.name}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {testimonial.location}
                    </p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* See More Button */}
        {testimonials.length > 6 && (
          <div className="text-center mt-12">
            <Button
              onClick={() => setShowAll(!showAll)}
              size="lg"
              variant="outline"
              className="rounded-full"
            >
              {showAll ? "Show Less" : `See All ${testimonials.length} Reviews`}
            </Button>
          </div>
        )}
      </div>
    </section>
  );
};
