import { Link } from "react-router-dom";
import { Layout } from "../components/Layout";
import { Button } from "../components/ui/Button";
import {
  Hammer,
  HardHat,
  Ruler,
  ShieldCheck,
  Clock,
  ArrowRight,
} from "lucide-react";
export function Home() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative bg-black text-white py-24 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-40">
          {/* Abstract pattern or image placeholder */}
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center bg-no-repeat grayscale mix-blend-overlay"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl text-center md:text-left">
            <div className="inline-block px-4 py-1 mb-6 border border-cyan-500/30 bg-cyan-500/10 rounded-full">
              <span className="text-cyan-400 font-bold uppercase tracking-widest text-xs">
                Building Excellence Since 2017
              </span>
            </div>
            <h1 className="text-5xl md:text-7xl font-black tracking-tighter leading-tight mb-6">
              <div className="text-center md:text-left">BUILD IT STRONG.</div>
              <div className="text-cyan-500 text-center md:text-left">
                TITAN STRONG.
              </div>
            </h1>
            <p className="text-xl text-gray-300 mb-10 max-w-2xl leading-relaxed">
              We deliver heavy-duty construction solutions with uncompromising
              quality. From commercial to custom residential projects, we carry
              the weight so you don't have to.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/contact">
                <Button size="lg" className="w-full sm:w-auto">
                  Start Your Project
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tight mb-4 text-black">
              Why Choose <span className="text-cyan-600">TitanStrong</span>
            </h2>
            <div className="h-1 w-24 bg-cyan-500 mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: ShieldCheck,
                title: "Unmatched Durability",
                desc: "We use premium materials and rigorous engineering to ensure your structure stands the test of time.",
              },
              {
                icon: Clock,
                title: "On-Time Delivery",
                desc: "Our project management methodology ensures we hit milestones without compromising on quality.",
              },
              {
                icon: HardHat,
                title: "Expert Team",
                desc: "Our certified professionals bring decades of experience to every job site, ensuring safety and precision.",
              },
            ].map((feature, idx) => (
              <div
                key={idx}
                className="group p-8 border border-gray-100 bg-gray-50 hover:bg-black hover:text-white transition-all duration-300 rounded-sm shadow-sm hover:shadow-xl hover:-translate-y-1"
              >
                <div className="w-14 h-14 bg-cyan-500 rounded-sm flex items-center justify-center mb-6 group-hover:bg-white transition-colors">
                  <feature.icon className="w-8 h-8 text-black" />
                </div>
                <h3 className="text-xl font-bold uppercase tracking-wide mb-3 text-gray-600 group-hover:text-white">
                  {feature.title}
                </h3>
                <p className="text-gray-600 group-hover:text-gray-300 leading-relaxed">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center md:items-end mb-12">
            <div className="text-center md:text-left">
              <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tight mb-4">
                Our Services
              </h2>
              <div className="h-1 w-24 bg-cyan-500 mx-auto md:mx-0"></div>
            </div>
            <Link
              to="/contact"
              className="hidden md:flex items-center text-cyan-500 font-bold uppercase tracking-wider hover:text-white transition-colors mt-4 md:mt-0"
            >
              View All Services <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Hammer,
                title: "General Contracting",
              },
              {
                icon: Ruler,
                title: "Design & Build",
              },
              {
                icon: HardHat,
                title: "Project Management",
              },
            ].map((service, idx) => (
              <div
                key={idx}
                className="bg-gray-800 p-8 border-b-4 border-transparent hover:border-cyan-500 transition-all duration-300 group cursor-pointer"
              >
                <service.icon className="w-10 h-10 text-gray-500 group-hover:text-cyan-500 mb-6 transition-colors" />
                <h3 className="text-lg font-bold uppercase tracking-wide mb-2">
                  {service.title}
                </h3>
                <p className="text-sm text-gray-400 mb-4">
                  Comprehensive solutions for projects of any scale.
                </p>
                <span className="text-xs font-bold uppercase tracking-widest text-cyan-500 group-hover:text-white transition-colors flex items-center">
                  Learn More <ArrowRight className="ml-1 w-3 h-3" />
                </span>
              </div>
            ))}
          </div>

          <div className="mt-8 md:hidden text-center">
            <Link
              to="/contact"
              className="inline-flex items-center text-cyan-500 font-bold uppercase tracking-wider hover:text-white transition-colors"
            >
              View All Services <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-cyan-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-5xl font-black text-black mb-6 uppercase tracking-tight">
            Ready to Build Something Strong?
          </h2>
          <p className="text-xl text-black/80 max-w-2xl mx-auto mb-10 font-medium">
            Contact us today for a free consultation and quote. Let's turn your
            vision into a concrete reality.
          </p>
          <Link to="/contact">
            <Button
              variant="secondary"
              size="lg"
              className="shadow-lg hover:shadow-xl"
            >
              Get Your Free Quote
            </Button>
          </Link>
        </div>
      </section>
    </Layout>
  );
}
