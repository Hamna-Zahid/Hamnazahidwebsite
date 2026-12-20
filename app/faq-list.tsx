"use client";

import { useState } from "react";
import { ArrowDownRight } from "lucide-react";

type FAQItem = {
  question: string;
  answer: string;
};

export default function FAQList({ items }: { items: FAQItem[] }) {
  const [hoveredQuestion, setHoveredQuestion] = useState<string | null>(null);
  const [pinnedQuestion, setPinnedQuestion] = useState<string | null>(
  items[0]?.question ?? null
);

  return (
    <div className="faq-list" data-reveal>
      {items.map((item, index) => {
        const isOpen =
          hoveredQuestion === item.question || pinnedQuestion === item.question;
        const answerId = `faq-answer-${index}`;

        return (
          <div
            className={`faq-item${isOpen ? " is-open" : ""}`}
            key={item.question}
            onMouseEnter={() => setHoveredQuestion(item.question)}
            onMouseLeave={() =>
              setHoveredQuestion((current) => current === item.question ? null : current)
            }
          >
            <button
              className="faq-question"
              type="button"
              aria-expanded={isOpen}
              aria-controls={answerId}
              onClick={() => {
                setPinnedQuestion((current) =>
                  current === item.question ? null : item.question
                );
              }}
            >
              <span>{item.question}</span>
              <ArrowDownRight size={17} aria-hidden="true" />
            </button>
            <div className="faq-answer" id={answerId} aria-hidden={!isOpen}>
              <p>{item.answer}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
