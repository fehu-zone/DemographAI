import { Metadata } from 'next';
import { Mail, MapPin, Phone } from 'lucide-react';

export const metadata: Metadata = {
    title: 'Contact',
    description: 'Get in touch with the DemographAI team.',
};

export default function ContactPage() {
    return (
        <div className="container mx-auto px-4 pt-28">
            <h1 className="text-4xl font-bold text-center mb-16 text-brand-cyan">Contact Us</h1>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                {/* Email */}
                <div className="flex flex-col items-center p-8 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-colors">
                    <div className="w-12 h-12 bg-brand-cyan/20 rounded-full flex items-center justify-center mb-4">
                        <Mail className="w-6 h-6 text-brand-cyan" />
                    </div>
                    <h3 className="text-lg font-semibold mb-2">Email</h3>
                    <p className="text-gray-400 text-sm">contact@demograph.ai</p>
                </div>

                {/* Location */}
                <div className="flex flex-col items-center p-8 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-colors">
                    <div className="w-12 h-12 bg-brand-blue/20 rounded-full flex items-center justify-center mb-4">
                        <MapPin className="w-6 h-6 text-brand-blue" />
                    </div>
                    <h3 className="text-lg font-semibold mb-2">Location</h3>
                    <p className="text-gray-400 text-sm text-center">Istanbul, Turkey</p>
                </div>

                {/* Social */}
                <div className="flex flex-col items-center p-8 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-colors">
                    <div className="w-12 h-12 bg-purple-500/20 rounded-full flex items-center justify-center mb-4">
                        <Phone className="w-6 h-6 text-purple-400" />
                    </div>
                    <h3 className="text-lg font-semibold mb-2">Support</h3>
                    <p className="text-gray-400 text-sm">Help Center & Community</p>
                </div>
            </div>
        </div>
    );
}
