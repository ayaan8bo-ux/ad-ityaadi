import React from 'react';

interface Package {
  price: number;
  title: string;
  features: string[];
  perks?: string[];
  isPopular?: boolean;
}

const CheckIcon: React.FC = () => (
    <svg className="w-5 h-5 text-blue-500 flex-shrink-0 mr-3 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
    </svg>
);

const StarIcon: React.FC = () => (
    <svg className="w-5 h-5 text-amber-500 flex-shrink-0 mr-3 mt-0.5" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
);

const PackageCard: React.FC<Package> = ({ price, title, features, perks, isPopular }) => {
    const formattedPrice = new Intl.NumberFormat('en-IN').format(price);

    return (
        <div className={`relative bg-white p-6 rounded-2xl border transition-all duration-300 ease-in-out h-full flex flex-col ${isPopular ? 'border-blue-500 shadow-xl scale-105 z-10' : 'border-brand-border shadow-md hover:shadow-lg'}`}>
            {isPopular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-blue-500 text-white text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-sm whitespace-nowrap">
                    Highly Suggested
                </div>
            )}
            
            <div className="text-center mb-6">
                <h3 className="text-lg font-bold text-brand-subtle uppercase tracking-wide mb-2">{title}</h3>
                <div className="flex justify-center items-baseline text-brand-dark-blue">
                    <span className="text-3xl font-serif font-bold">₹{formattedPrice}</span>
                    <span className="text-base font-normal text-gray-500 ml-1">/ mo</span>
                </div>
            </div>

            <div className="border-t border-dashed border-brand-border mb-6"></div>
            
            <div className="flex-grow space-y-6">
                <ul className="space-y-3 text-sm text-brand-text">
                    {features.map((feature, idx) => (
                        <li key={idx} className="flex items-start leading-snug">
                            <CheckIcon />
                            <span>{feature}</span>
                        </li>
                    ))}
                </ul>

                {perks && perks.length > 0 && (
                    <div className="bg-amber-50 rounded-xl p-4 border border-amber-100 mt-4">
                        <p className="text-xs font-bold text-amber-600 uppercase tracking-wider mb-3">Exclusive Perks</p>
                        <ul className="space-y-3 text-sm text-brand-dark-blue font-medium">
                            {perks.map((perk, idx) => (
                                <li key={idx} className="flex items-start leading-snug">
                                    <StarIcon />
                                    <span>{perk}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}
            </div>
        </div>
    );
};

const PackagesSection: React.FC = () => {
    const packages: Package[] = [
        { 
            price: 10000, 
            title: "Starter",
            features: [
                "Up to 6 finished contents per month",
                "20 Instagram Stories",
                "1 Shoot day only",
                "Up to 2 Influencer collabs",
                "No paid boosting included"
            ]
        },
        { 
            price: 12000, 
            title: "Essential",
            features: [
                "Up to 6 finished contents per month",
                "20 Instagram Stories",
                "1 Shoot day only",
                "Up to 2 Influencer collabs",
                "Google Maps optimization",
                "Management of ad campaigns (Budget up to ₹25,000)"
            ]
        },
        { 
            price: 25000, 
            title: "Growth",
            isPopular: true,
            features: [
                "Up to 14 finished contents per month",
                "Full story & comment management",
                "Multiple shoot days",
                "Google Maps optimization & ranking",
                "In-store activity ideas & coverage",
                "Management of ad campaigns (Budget up to ₹2 Lacs)"
            ],
            perks: [
                "Website design & development",
                "Webmail set-up"
            ]
        },
        { 
            price: 40000, 
            title: "Dominance",
            features: [
                "Full-time social media management",
                "Unlimited content creation",
                "Multiple shoot days",
                "Google Maps optimization & ranking",
                "In-store activity ideas & coverage",
                "Management of ad campaigns (Budget up to ₹10 Lacs)"
            ],
            perks: [
                "Website design & development",
                "Webmail set-up",
                "Blue Tick verification (IG, FB, WhatsApp Business)"
            ]
        },
    ];

    return (
        <div>
            <div className="text-center max-w-3xl mx-auto animate-fadeInUp" style={{ animationDelay: '0.1s' }}>
                <h2 className="text-4xl font-serif font-bold text-brand-dark-blue">Packages & Deliverables</h2>
                <p className="mt-2 text-lg text-brand-subtle">
                    Transparent pricing. Tangible results. Choose the scale that fits your vision.
                </p>
            </div>
            
            <div className="mt-12 max-w-7xl mx-auto grid gap-6 md:grid-cols-2 xl:grid-cols-4 items-start">
                {packages.map((pkg, index) => (
                    <div key={pkg.price} className="h-full animate-fadeInUp" style={{ animationDelay: `${0.2 + index * 0.1}s` }}>
                        <PackageCard {...pkg} />
                    </div>
                ))}
            </div>

             <div className="mt-16 max-w-4xl mx-auto animate-fadeInUp" style={{ animationDelay: '0.6s' }}>
                <div className="bg-slate-50 border border-brand-border rounded-xl p-6 md:p-8 text-center relative overflow-hidden">
                    <div className="relative z-10">
                        <h4 className="font-bold font-serif text-lg text-brand-dark-blue mb-4 flex items-center justify-center">
                            <svg className="w-5 h-5 mr-2 text-brand-subtle" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                            Remarks
                        </h4>
                        <div className="space-y-2 text-brand-text">
                            <p className="font-medium">These are agency fees, ad budgets are <span className="font-bold text-brand-dark-blue">not included</span>.</p>
                            <p className="font-medium">Perks are only available for the <span className="font-bold text-brand-dark-blue">duration of the contract</span>.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PackagesSection;