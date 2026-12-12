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
              I&apos;m an IT professional and a high school Computer Science teacher based in
              Kathmandu. I teach networking, programming, IoT, and robotics.
            </p>
            <p>
              Outside the classroom, I work on freelance web/mobile app development and machine learning
              projects. Collaborating with Bitcraft Technology and international clients, I build
              responsive, scalable products using React Native, Next.js, and Django, while also
              designing ML and DL models across healthcare, finance, transportation, and social
              media. I&apos;m also actively studying cybersecurity and exploring the latest AI tools to keep my skills sharp and up-to-date.
            </p>
          </div>
          <div className="about__education">
            <div className="education-flow">
              {EDUCATION_ITEMS.map((item) => (
                <div key={item.institution} className="education-item">
                  <h4>{item.institution}</h4>
                  {item.college && <p className="education-college">{item.college}</p>}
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
