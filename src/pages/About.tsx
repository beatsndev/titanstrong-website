import { Layout } from "../components/Layout";
import { Button } from "../components/ui/Button";
import { CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";
export function About() {
  return (
    <Layout>
      {/* Header */}
      <div className="bg-black text-white py-20 border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-4">
            About Us
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            More than just builders. We are partners in your success, dedicated
            to strength, integrity, and excellence.
          </p>
        </div>
      </div>

      {/* Story Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-block px-3 py-1 mb-4 border border-cyan-500 text-cyan-600 rounded-full text-xs font-bold uppercase tracking-widest">
                Our Story
              </div>
              <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tight mb-6 text-black">
                Forging a Legacy of{" "}
                <span className="text-cyan-600">Strength</span>
              </h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Founded in 2017, TitanStrong Construction began with a simple
                mission: to build structures that don't just stand, but endure.
                What started as a small team of dedicated craftsmen has grown
                into a premier construction firm handling the region's most
                complex projects.
              </p>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Our name reflects our philosophy. Like the Titans of myth, we
                believe in power, resilience, and foundational strength. We
                don't cut corners. We don't compromise. We build.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  "Licensed & Insured",
                  "Multiple years of Experience",
                  "Safety First Culture",
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center">
                    <CheckCircle2 className="w-5 h-5 text-cyan-500 mr-3 flex-shrink-0" />
                    <span className="font-bold text-gray-800">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="absolute -top-4 -left-4 w-24 h-24 bg-cyan-500 rounded-sm z-0"></div>
              <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-black rounded-sm z-0"></div>
              <img
                src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=2070&auto=format&fit=crop"
                alt="Construction team reviewing plans"
                className="relative z-10 w-full h-[500px] object-cover rounded-sm shadow-2xl grayscale hover:grayscale-0 transition-all duration-500"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-black text-white text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-black uppercase mb-6">
            Want to join our team?
          </h2>
          <p className="text-gray-400 mb-8">
            We are always looking for strong, dedicated professionals to join
            the Titan family.
          </p>
          <Link to="/contact">
            <Button
              variant="outline"
              className="text-white border-white hover:bg-white hover:text-black"
            >
              Contact Us
            </Button>
          </Link>
        </div>
      </section>
    </Layout>
  );
}
