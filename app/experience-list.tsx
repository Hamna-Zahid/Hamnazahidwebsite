"use client";

import { useState } from "react";
import { ArrowDownRight } from "lucide-react";

type Position = {
  period: string;
  role: string;
  details: string[];
};

type Experience =
  | (Position & { company: string })
  | { company: string; positions: Position[] };

export default function ExperienceList({
  experiences
}: {
  experiences: Experience[];
}) {
  const [activeKey, setActiveKey] = useState<string | null>(null);
  const [hoveredKey, setHoveredKey] = useState<string | null>(null);

  return (
    <div className="experience-list" data-reveal>
      {experiences.map((item, index) => {
        if ("positions" in item) {
          return (
            <article
              className="experience-row experience-company-group"
              key={item.company}
            >
              <span className="period">JUN 2021 — JAN 2023</span>
              <div className="experience-main">
                <span className="experience-company-group-name">{item.company}</span>
                <div className="experience-positions">
                  {item.positions.map((position, positionIndex) => {
                    const key = `${index}-${positionIndex}`;
                    const isOpen = activeKey === key || hoveredKey === key;
                    const detailsId = `experience-details-${key}`;

                    return (
                      <div
                        className={`experience-position${isOpen ? " is-open" : ""}`}
                        key={position.role}
                        onMouseEnter={() => setHoveredKey(key)}
                        onMouseLeave={() =>
                          setHoveredKey((current) => current === key ? null : current)
                        }
                      >
                        <span className="experience-position-marker" aria-hidden="true" />
                        <div className="experience-position-content">
                          <button
                            className="experience-trigger"
                            type="button"
                            aria-expanded={isOpen}
                            aria-controls={detailsId}
                            onClick={() =>
                              setActiveKey((current) => current === key ? null : key)
                            }
                          >
                            <span className="experience-title">
                              <span>{position.role}</span>
                              <span className="experience-position-period">{position.period}</span>
                            </span>
                            <ArrowDownRight size={17} aria-hidden="true" />
                          </button>
                          <div
                            className="experience-details-clip"
                            id={detailsId}
                            aria-hidden={!isOpen}
                          >
                            <ul className="experience-details">
                              {position.details.map((detail) => (
                                <li key={detail}>{detail}</li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </article>
          );
        }

        const key = `${index}`;
        const isOpen = activeKey === key || hoveredKey === key;
        const detailsId = `experience-details-${key}`;

        return (
          <article
            className={`experience-row${isOpen ? " is-open" : ""}`}
            key={`${item.company}-${item.role}`}
            onMouseEnter={() => setHoveredKey(key)}
            onMouseLeave={() =>
              setHoveredKey((current) => current === key ? null : current)
            }
          >
            <span className="period">{item.period}</span>
            <div className="experience-main">
              <button
                className="experience-trigger"
                type="button"
                aria-expanded={isOpen}
                aria-controls={detailsId}
                onClick={() =>
                  setActiveKey((current) => current === key ? null : key)
                }
              >
                <span className="experience-title">
                  <span>{item.role}</span>
                  <span className="experience-company">{item.company}</span>
                </span>
                <ArrowDownRight size={17} aria-hidden="true" />
              </button>
              <div
                className="experience-details-clip"
                id={detailsId}
                aria-hidden={!isOpen}
              >
                <ul className="experience-details">
                  {item.details.map((detail) => (
                    <li key={detail}>{detail}</li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
