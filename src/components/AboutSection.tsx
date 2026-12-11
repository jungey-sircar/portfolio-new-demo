import React from 'react';
import { EDUCATION_ITEMS } from '@/data/about';

export function AboutSection() {
  return (
    <section className="section section--light" id="about">
      <div className="section__container">
        <h2 className="section__title">About Me</h2>
        <div className="section__content">
          <div className="about__text">
            <p>
              I&apos;m an AI/ML Engineer building production computer vision pipelines and LLM
              Systems. At{' '}
              <a
                href="https://www.thedataisland.com/"
                className="about__link"
                target="_blank"
                rel="noopener"
              >
                The Data Island
              </a>
              , I work on Unilever Bangladesh&apos;s retail intelligence platform, where our
              computer vision pipeline processes 1.5M+ field images each month across 600+ SKUs. My
              work there spans production ML pipeline operations, model training, fine-tuning and
              deployment and evolving our systems toward more scalable service-oriented
              architectures.
            </p>
            <p>
              Outside of that, I build agent harnesses, with a focus on what keeps them reliable:
              sandboxed execution, cost limits and evaluation. I also contribute to open-source
              machine learning projects and conduct academic research in deep learning and edge AI.
            </p>
          </div>
          <div className="about__education">
            <div className="education-flow">
              {EDUCATION_ITEMS.map((item) => (
                <div key={item.institution} className="education-item">
                  <h4>{item.institution}</h4>
                  <p className="education-degree">{item.degree}</p>
                  <p className="education-date">{item.date}</p>
                  <p className="education-details">{item.details}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
