import { Link } from "react-router-dom";
import { Facebook, Instagram, Linkedin, Phone, ArrowRight } from "lucide-react";
export function Footer() {
  return (
    <footer className="bg-black text-white pt-16 pb-8 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Column */}
          <div className="space-y-6">
            <div className="flex flex-col items-start">
              <img
                src="https://cdn.magicpatterns.com/uploads/vaxC5gSqwpQ9rETcgzFqf4/TitanStrongConst_cropped.png"
                alt="TitanStrong Construction"
                className="h-12 w-auto mb-4"
              />
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Building the future with strength and precision. We deliver
              industrial-grade construction solutions for residential and
              commercial projects.
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="bg-gray-800 p-2 rounded-sm hover:bg-cyan-500 hover:text-black transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="bg-gray-800 p-2 rounded-sm hover:bg-cyan-500 hover:text-black transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="bg-gray-800 p-2 rounded-sm hover:bg-cyan-500 hover:text-black transition-colors"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold uppercase tracking-wider mb-6 border-l-4 border-cyan-500 pl-3">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {["Home", "About Us", "Services", "Projects", "Contact"].map(
                (item) => (
                  <li key={item}>
                    <Link
                      to={
                        item === "Home"
                          ? "/"
                          : `/${item.toLowerCase().replace(" ", "-")}`
                      }
                      className="text-gray-400 hover:text-cyan-500 flex items-center group transition-colors"
                    >
                      <ArrowRight className="w-3 h-3 mr-2 opacity-0 group-hover:opacity-100 transition-opacity text-cyan-500" />
                      {item}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-bold uppercase tracking-wider mb-6 border-l-4 border-cyan-500 pl-3">
              Our Services
            </h3>
            <ul className="space-y-3">
              {[
                "Commercial Construction",
                "Residential Renovation",
                "Industrial Roofing",
                "Structural Engineering",
                "Project Management",
              ].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-gray-400 hover:text-cyan-500 transition-colors"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold uppercase tracking-wider mb-6 border-l-4 border-cyan-500 pl-3">
              Contact Us
            </h3>
            <ul className="space-y-4">
              <li className="flex items-center">
                <Phone className="w-5 h-5 text-cyan-500 mr-3 flex-shrink-0" />
                <span className="text-gray-400">(530) 559-7419</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p>
            &copy; {new Date().getFullYear()} TitanStrong Construction. All
            rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-cyan-500">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-cyan-500">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
