import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import App from './App';

describe('homepage server-rendered content', () => {
  const markup = renderToStaticMarkup(<App />);

  it('includes the main clinic sections', () => {
    expect(markup).toContain('Your Smile');
    expect(markup).toContain('Our Services');
    expect(markup).toContain('About Us');
    expect(markup).toContain('Professional Training');
    expect(markup).toContain('Why Choose Us');
    expect(markup).toContain('What Our Patients Say');
    expect(markup).toContain('Get In Touch');
  });

  it('includes the clinic imagery', () => {
    expect(markup).toContain('hero-dentist.jpg');
    expect(markup).toContain('about-clinic.jpg');
  });

  it('includes the appointment form and its required fields', () => {
    expect(markup).toContain('Request Appointment');
    expect(markup).toContain('Full Name');
    expect(markup).toContain('Email Address');
    expect(markup).toContain('Phone Number');
    expect(markup).toContain('Preferred Date');
  });
});
