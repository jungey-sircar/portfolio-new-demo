import React from 'react';
import { SKILL_CATEGORIES } from '@/data/skills';

export function SkillsSection() {
  return (
    <section className="section section--dark skills-rails-ready" id="skills">
      <div className="section__container">
        <h2 className="section__title">Tools and Technologies</h2>
        <div className="section__content">
          <div className="skills-grid">
            {SKILL_CATEGORIES.map((category) => (
              <div
                key={category.category}
                className="skill-category card card--glass"
                data-category={category.category}
              >
                <h3 className="skill-category__title sr-only">{category.category}</h3>
                <ul className="skill-list">
                  {category.items.map((item) => (
                    <li
                      key={item.label}
                      className={`skill-item${item.primary ? ' skill-item--primary' : ''}`}
                    >
                      {item.label}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
