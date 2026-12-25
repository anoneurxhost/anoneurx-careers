import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, MapPin, Clock, FileCheck, Send, Flame } from "lucide-react";
import PageTransition from "@/components/PageTransition";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const Hackathon = () => {
  const navigate = useNavigate();

  const upcomingEvents = [
    {
      id: "climate-hack-2024",
      title: "Climate Hack",
      date: "June 8-10, 2024",
      location: "Online",
      duration: "48 hours",
      maxTeamSize: 4,
      themes: ["Climate", "IoT", "Energy"],
      description: "Tech that fights climate change and reduces emissions.",
      spotsLeft: 88,
      gradient: "from-cyan-500/20 to-blue-500/20",
    },
    {
      id: "ai-innovation-2024",
      title: "AI Innovation Hackathon",
      date: "March 15-17, 2024",
      location: "San Francisco, CA",
      duration: "48 hours",
      maxTeamSize: 4,
      themes: ["AI/ML", "Healthcare", "Sustainability"],
      description: "Build AI solutions addressing real-world challenges in healthcare and climate change.",
      spotsLeft: 45,
      gradient: "from-blue-500/20 to-cyan-500/20",
    },
    {
      id: "blockchain-buildout-2024",
      title: "Blockchain BuildOut",
      date: "April 22-24, 2024",
      location: "Austin, TX",
      duration: "54 hours",
      maxTeamSize: 5,
      themes: ["DeFi", "NFTs", "Web3"],
      description: "Create the next generation of decentralized applications and blockchain solutions.",
      spotsLeft: 67,
      gradient: "from-blue-500/20 to-rose-500/20",
    },
    {
      id: "quantum-challenge-2024",
      title: "Quantum Computing Challenge",
      date: "May 10-12, 2024",
      location: "Boston, MA",
      duration: "48 hours",
      maxTeamSize: 3,
      themes: ["Quantum Algorithms", "Hardware", "Applications"],
      description: "Push the boundaries of quantum computing with practical applications.",
      spotsLeft: 23,
      gradient: "from-emerald-500/20 to-teal-500/20",
    },
  ];

  return (
    <PageTransition>
      <div className="min-h-screen">
        {/* Hero */}
        <section className="min-h-[80vh] flex items-center justify-center relative overflow-hidden px-4">
          <div className="absolute top-20 left-20 w-80 h-80 bg-blue-500/10 rounded-full blur-[140px]" />
          <div className="absolute bottom-20 right-20 w-72 h-72 bg-rose-500/10 rounded-full blur-[120px]" />

          <div className="container mx-auto max-w-6xl relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center mb-16"
            >
              <Badge className="mb-6 bg-white/5 text-blue-300 border-white/10 px-5 py-2 backdrop-blur-xl">
                <Flame className="w-4 h-4 mr-2" />
                Hackathon Hub
              </Badge>
              <h1 className="text-4xl md:text-6xl font-bold mb-6 text-white leading-tight">
                Code. Compete.
                <span className="block bg-gradient-to-r from-blue-400 via-rose-400 to-orange-400 bg-clip-text text-transparent">
                  Create.
                </span>
              </h1>
              <p className="text-lg text-gray-400 max-w-xl mx-auto mb-10">
                Join global hackathons and build innovative solutions with fellow developers.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button variant="glass" size="lg" className="px-8" onClick={() => navigate('/careers/hackathon/apply')}>
                  <Send className="w-5 h-5 mr-2" />
                  Register Now
                </Button>
                <Button variant="outline" size="lg" className="px-8" onClick={() => navigate('/verify?mode=hackathon')}>
                  <FileCheck className="w-5 h-5 mr-2" />
                  Check Status
                </Button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Upcoming Events */}
        <section className="py-24 px-4">
          <div className="container mx-auto max-w-6xl">
            <div className="text-center mb-14">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">Upcoming Hackathons</h2>
              <p className="text-gray-400">Register now — spots are limited</p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {upcomingEvents.map((event, i) => (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Card className={`bg-gradient-to-br ${event.gradient} backdrop-blur-2xl border border-white/[0.08] rounded-2xl hover:border-white/20 hover:-translate-y-0.5 transition-all duration-300 h-full`}>
                    <CardContent className="p-5">
                      <div className="flex flex-wrap gap-1 mb-3">
                        {event.themes.map((theme, idx) => (
                          <span key={idx} className="text-[10px] text-gray-400 bg-white/10 border border-white/5 px-2 py-0.5 rounded-full">
                            {theme}
                          </span>
                        ))}
                      </div>

                      <h3 className="text-base font-bold text-white mb-2">{event.title}</h3>
                      <p className="text-xs text-gray-400 mb-4">{event.description}</p>

                      <div className="space-y-2.5 text-sm">
                        <div className="flex items-center text-gray-400">
                          <Calendar className="w-4 h-4 mr-2.5 text-gray-600" />
                          {event.date}
                        </div>
                        <div className="flex items-center text-gray-400">
                          <MapPin className="w-4 h-4 mr-2.5 text-gray-600" />
                          {event.location}
                        </div>
                        <div className="flex items-center text-gray-400">
                          <Clock className="w-4 h-4 mr-2.5 text-gray-600" />
                          {event.duration}
                        </div>
                        <div className="flex items-center justify-end">
                          <span className="text-xs text-gray-500">{event.spotsLeft} spots left</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </PageTransition>
  );
};

export default Hackathon;
