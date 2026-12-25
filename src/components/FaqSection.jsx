import React from "react";

const faqs = [
  {
    question: "Is CineNest free to use?",
    answer:
      "Yes! Browsing movies, exploring TV shows, creating an account, and saving your favorites is completely free.",
  },
  {
    question: "How do I add a movie to CineNest?",
    answer:
      "Sign in to your account, click 'Add Movie' in the top navigation bar, fill in the poster URL, title, genre, rating, and summary, then hit submit.",
  },
  {
    question: "Where can I find my saved favorites?",
    answer:
      "After logging in, click 'My Favorites' in the navigation bar to view or remove any movie you have bookmarked.",
  },
  {
    question: "Can I update or delete a movie?",
    answer:
      "Yes! Open any movie's detail page while signed in and you will see easy buttons to update its details or remove it.",
  },
];

const FaqSection = () => {
  return (
    <section
      className="bg-[#09090D] py-16 px-6 border-t border-white/5"
      aria-labelledby="faq-heading"
    >
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#00A8E8]">
            Got Questions?
          </p>
          <h2
            id="faq-heading"
            className="text-3xl md:text-4xl font-bebas tracking-wide text-[#9B5DE5] mt-1"
          >
            Frequently Asked Questions
          </h2>
        </div>

        <div className="faq-accordion space-y-3">
          {faqs.map((item) => (
            <details key={item.question}>
              <summary>{item.question}</summary>
              <div className="px-5 pb-4 pl-10 text-sm text-gray-400 leading-relaxed">
                {item.answer}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FaqSection;
