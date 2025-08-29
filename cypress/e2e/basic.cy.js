/* global describe, beforeEach, it, cy */

describe('River City Roofing Services Website', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('should load the homepage successfully', () => {
    cy.contains('River City Roofing Services');
    cy.get('h1').should('contain', 'Professional Roofing Solutions');
  });

  it('should have working navigation', () => {
    // Test navigation links
    cy.get('nav a[href="#services"]').click();
    cy.get('#services').should('be.visible');
    
    cy.get('nav a[href="#about"]').click();
    cy.get('#about').should('be.visible');
    
    cy.get('nav a[href="#gallery"]').click();
    cy.get('#gallery').should('be.visible');
    
    cy.get('nav a[href="#contact"]').click();
    cy.get('#contact').should('be.visible');
  });

  it('should display all service cards', () => {
    cy.get('.service-card').should('have.length', 6);
    cy.contains('Residential Roofing');
    cy.contains('Commercial Roofing');
    cy.contains('Roof Repairs');
    cy.contains('Roof Inspections');
    cy.contains('Gutter Services');
    cy.contains('Emergency Services');
  });

  it('should have working gallery filters', () => {
    cy.get('.gallery-item').should('have.length', 6);
    
    // Test filter buttons
    cy.get('.filter-btn[data-filter="residential"]').click();
    cy.get('.gallery-item[data-category="residential"]').should('be.visible');
    
    cy.get('.filter-btn[data-filter="commercial"]').click();
    cy.get('.gallery-item[data-category="commercial"]').should('be.visible');
    
    cy.get('.filter-btn[data-filter="repairs"]').click();
    cy.get('.gallery-item[data-category="repairs"]').should('be.visible');
    
    cy.get('.filter-btn[data-filter="all"]').click();
    cy.get('.gallery-item').should('have.length', 6);
  });

  it('should have a functional contact form', () => {
    cy.get('#contact-form').within(() => {
      cy.get('#name').type('Test User');
      cy.get('#email').type('test@example.com');
      cy.get('#phone').type('123-456-7890');
      cy.get('#service').select('Residential Roofing');
      cy.get('#message').type('This is a test message');
      
      // Form validation should pass
      cy.get('button[type="submit"]').should('not.be.disabled');
    });
  });

  it('should have working phone links', () => {
    cy.get('a[href^="tel:"]').should('have.attr', 'href', 'tel:386-259-0609');
  });

  it('should have proper meta tags for SEO', () => {
    cy.get('meta[name="description"]').should('have.attr', 'content');
    cy.get('meta[name="keywords"]').should('have.attr', 'content');
    cy.get('meta[property="og:title"]').should('have.attr', 'content');
    cy.get('meta[property="og:description"]').should('have.attr', 'content');
    cy.get('link[rel="canonical"]').should('have.attr', 'href');
  });
});
