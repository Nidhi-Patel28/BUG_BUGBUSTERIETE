import React from 'react';
import AnimatedFAQ from './AnimatedFAQ';

const Faqdata = [
  {
    faqs: [
      {
        question: "What is the flow for BugBuster 2025?",
        answer:"It starts with a workshop outlining the important aspects in the hackathon. You will then go through a series of online and offline tests after which teams will be awarded according to the distribution above.",
        potionColor: "from-orange-500/50 to-red-500/50"
      },
      {
        question: "What do I need?  ",
        answer: "1. A PC with a good internet connection 2.In-depth knowledge of basic electronic components 3.An open mind and willingness to learn Everything else will be taught to you in the course of BugBuster 2025.",
        potionColor: "from-blue-500/50 to-purple-500/50"
      },
      {
        question: "Will I have to come offline for BugBuster?",
        answer: "Only the teams that pass the online rounds will be called for a offline troubleshooting round.",
        potionColor: "from-pink-500/50 to-red-500/50"
      },
      {
        question: "How many members in a team?        ",
        answer: "The competition is designed for a team of 3 members but it is upto the team leaders to decide between a team of 1 to 3 members. ",
        potionColor: "from-yellow-500/50 to-orange-500/50"
      },
      {
        question: "What is registration fee?",
        answer: "Candidates Selected for Phase 4 will be required to Pay ₹450",
        potionColor: "from-green-500/50 to-emerald-500/50"
      },
      {
        question: "What is the evaluation criteria? ",
        answer: "It is different for different phases and will be communicated to you at the time of the phase.",
        potionColor: "from-blue-500/50 to-cyan-500/50"
      }
    ]
  }
];

const BugBusterFaq = () => {
  return (
    <div className="container mx-auto px-6 lg:px-16 py-12 font-MarvelFont">
      <AnimatedFAQ faqs={Faqdata[0].faqs} />
    </div>
  );
}

export default BugBusterFaq;
