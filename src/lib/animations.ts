import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

// Text reveal animation (simplified without SplitText plugin)
export const revealText = (element: HTMLElement, options = {}) => {
  return gsap.from(element, {
    opacity: 0,
    y: 30,
    duration: 0.8,
    ease: 'power4.out',
    scrollTrigger: {
      trigger: element,
      start: 'top 85%',
      toggleActions: 'play none none reverse'
    },
    ...options
  });
};

// Fade in up animation
export const fadeInUp = (element: string | HTMLElement, options = {}) => {
  return gsap.from(element, {
    y: 60,
    opacity: 0,
    duration: 1,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: element,
      start: 'top 85%',
      toggleActions: 'play none none reverse'
    },
    ...options
  });
};

// Parallax scroll
export const parallaxScroll = (element: string | HTMLElement, speed = 0.5) => {
  return gsap.to(element, {
    y: () => (typeof window !== 'undefined' ? -ScrollTrigger.maxScroll(window) * speed : 0),
    ease: 'none',
    scrollTrigger: {
      start: 0,
      end: 'max',
      invalidateOnRefresh: true,
      scrub: 0
    }
  });
};

// Gradient animation
export const animateGradient = (element: HTMLElement) => {
  return gsap.to(element, {
    backgroundPosition: '200% center',
    duration: 8,
    ease: 'none',
    repeat: -1
  });
};

// Scale on scroll
export const scaleOnScroll = (element: string | HTMLElement) => {
  return gsap.fromTo(element,
    { scale: 0.8, opacity: 0 },
    {
      scale: 1,
      opacity: 1,
      duration: 1,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: element,
        start: 'top 80%',
        toggleActions: 'play none none reverse'
      }
    }
  );
};

// Magnetic button effect
export const magneticButton = (button: HTMLElement, strength = 0.5) => {
  const handleMouseMove = (e: MouseEvent) => {
    const { left, top, width, height } = button.getBoundingClientRect();
    const centerX = left + width / 2;
    const centerY = top + height / 2;

    const deltaX = (e.clientX - centerX) * strength;
    const deltaY = (e.clientY - centerY) * strength;

    gsap.to(button, {
      x: deltaX,
      y: deltaY,
      duration: 0.3,
      ease: 'power2.out'
    });
  };

  const handleMouseLeave = () => {
    gsap.to(button, {
      x: 0,
      y: 0,
      duration: 0.5,
      ease: 'elastic.out(1, 0.5)'
    });
  };

  button.addEventListener('mousemove', handleMouseMove);
  button.addEventListener('mouseleave', handleMouseLeave);

  return () => {
    button.removeEventListener('mousemove', handleMouseMove);
    button.removeEventListener('mouseleave', handleMouseLeave);
  };
};

// Counter animation
export const animateCounter = (
  element: HTMLElement,
  target: number,
  suffix = ''
) => {
  const obj = { value: 0 };

  return gsap.to(obj, {
    value: target,
    duration: 2,
    ease: 'power2.out',
    onUpdate: () => {
      element.textContent = Math.round(obj.value) + suffix;
    },
    scrollTrigger: {
      trigger: element,
      start: 'top 85%',
      toggleActions: 'play none none reverse'
    }
  });
};

// Stagger children animation
export const staggerChildren = (container: string | HTMLElement, childSelector: string) => {
  return gsap.from(`${typeof container === 'string' ? container : ''} ${childSelector}`, {
    opacity: 0,
    y: 40,
    stagger: 0.1,
    duration: 0.8,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: container,
      start: 'top 80%',
      toggleActions: 'play none none reverse'
    }
  });
};
