import { useState } from 'react';

const rsvpBg =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuCmrBGkdNjTaoeodQln6_3Q__EZnbxxzMhlDg2XJPdw_WYw3RTk-K0saYbgRGq77StdnVd_PQf6_X6Xb45w7pWjDA-x2lTPBRXxlBQ_1AvVPQ4gQ9xkUVfUDrwZPBmWAol-mhBXy1LpsYdwUvcbguyn5_z-wkUQSRKiS_DPhX3MuDn-777XP6Su_fBqRmqpV19vP39XnLMeww0hGJxQcAugvZSKLIhhAsDkT2VRz9qoFTHR6wUg_o7lxHTGO-EbzWH57VECuj_b0Hk';

export default function RSVP() {
  const [name, setName] = useState('');
  const [submitted, setSubmitted] = useState(null); // 'accept' | 'decline' | null

  const handleSubmit = (response) => {
    setSubmitted(response);
    // In production, send to backend here
  };

  return (
    <section className="relative py-stack-lg min-h-[600px] flex items-center justify-center" id="rsvp">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-fixed bg-center"
        style={{ backgroundImage: `url('${rsvpBg}')` }}
        role="img"
        aria-label="A romantic overhead shot of a classic wedding invitation suite"
      >
        <div className="absolute inset-0 bg-surface/40 backdrop-blur-[2px]" />
      </div>

      {/* Card */}
      <div className="relative z-10 w-full max-w-lg px-margin-mobile fade-in">
        <div className="bg-surface-container-lowest p-10 md:p-16 text-center grain-texture shadow-xl">
          {submitted ? (
            <div className="space-y-4">
              <span className="material-symbols-outlined text-5xl text-primary">
                {submitted === 'accept' ? 'celebration' : 'sentiment_calm'}
              </span>
              <h2 className="font-display-names text-headline-lg text-primary italic">
                {submitted === 'accept' ? "We Can\u2019t Wait!" : "You\u2019ll Be Missed"}
              </h2>
              <p className="font-body-lg text-on-surface-variant italic">
                {submitted === 'accept'
                  ? `Thank you, ${name || 'dear guest'}. We look forward to celebrating with you.`
                  : `Thank you for letting us know, ${name || 'dear guest'}. We'll miss you.`}
              </p>
              <button
                onClick={() => setSubmitted(null)}
                className="mt-6 border border-primary px-6 py-2 font-label-caps text-label-caps text-primary hover:bg-primary/5 transition-colors"
              >
                Change Response
              </button>
            </div>
          ) : (
            <>
              <h2 className="font-display-names text-headline-lg text-primary italic mb-4">
                Kindly Reply
              </h2>
              <p className="font-label-caps text-label-caps text-secondary mb-10">
                BY SEPTEMBER 1ST, 2024
              </p>
              <div className="space-y-6">
                <div className="relative">
                  <input
                    className="w-full bg-transparent border-0 border-b border-outline-variant focus:ring-0 focus:border-primary px-0 py-2 placeholder-secondary-fixed-dim font-body-md italic"
                    id="guest_name"
                    placeholder="Your Full Name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
                <div className="flex gap-4">
                  <button
                    onClick={() => handleSubmit('decline')}
                    className="flex-1 border border-primary py-3 font-label-caps text-label-caps text-primary hover:bg-primary/5 transition-colors"
                  >
                    Regretfully Decline
                  </button>
                  <button
                    onClick={() => handleSubmit('accept')}
                    className="flex-1 bg-primary py-3 font-label-caps text-label-caps text-on-primary hover:bg-primary/90 transition-all"
                  >
                    Joyfully Accept
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
