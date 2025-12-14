import anime from 'animejs';

export const animateCountUp = (element: HTMLElement, finalValue: number, duration: number = 2000) => {
  const animation = anime({
    targets: { value: 0 },
    value: finalValue,
    duration,
    easing: 'easeOutQuad',
    round: 1,
    update(anim) {
      element.textContent = anim.progress < 100
        ? Math.floor(anim.progress * finalValue / 100).toString()
        : finalValue.toString();
    }
  });
  return animation;
};

export const animateElementsOnScroll = (selector: string, options?: Record<string, any>) => {
  const elements = document.querySelectorAll(selector);

  elements.forEach((element, index) => {
    anime({
      targets: element,
      opacity: [0, 1],
      translateY: [30, 0],
      delay: index * 100,
      duration: 800,
      easing: 'easeOutQuad'
    });
  });
};

export const animateStaggered = (selector: string, animationProps: Record<string, any>) => {
  return anime({
    targets: selector,
    ...animationProps,
    delay: anime.stagger(50)
  });
};

export const pulseAnimation = (element: HTMLElement) => {
  return anime({
    targets: element,
    scale: [1, 1.05, 1],
    duration: 2000,
    easing: 'easeInOutQuad',
    loop: true
  });
};

export const floatingAnimation = (element: HTMLElement) => {
  return anime({
    targets: element,
    translateY: [-10, 10, -10],
    duration: 4000,
    easing: 'easeInOutSine',
    loop: true
  });
};

export const rotateAnimation = (element: HTMLElement) => {
  return anime({
    targets: element,
    rotate: [0, 360],
    duration: 20000,
    easing: 'linear',
    loop: true
  });
};

export const glitchAnimation = (element: HTMLElement) => {
  return anime.timeline({
    autoplay: false,
    loop: true
  })
    .add({
      targets: element,
      translateX: anime.stagger([-5, 5, -5, 0]),
      duration: 100,
      easing: 'easeInOutQuad'
    }, 0)
    .add({
      targets: element,
      opacity: [1, 0.7, 1],
      duration: 100,
      easing: 'easeInOutQuad'
    }, 0);
};

export const morphAnimation = (element: HTMLElement) => {
  return anime({
    targets: element,
    borderRadius: ['0%', '50%', '0%'],
    duration: 3000,
    easing: 'easeInOutQuad',
    loop: true
  });
};

export const shimmerAnimation = (element: HTMLElement) => {
  const gradient = element as HTMLElement & { style: CSSStyleDeclaration & { backgroundPosition?: string } };

  return anime({
    targets: gradient.style,
    backgroundPosition: ['0% 0%', '100% 0%', '0% 0%'],
    duration: 2000,
    easing: 'linear',
    loop: true
  });
};

export const slideInAnimation = (element: HTMLElement, direction: 'left' | 'right' | 'up' | 'down' = 'left', distance: number = 50) => {
  const translateMap = {
    left: { translateX: [-distance, 0] },
    right: { translateX: [distance, 0] },
    up: { translateY: [distance, 0] },
    down: { translateY: [-distance, 0] }
  };

  return anime({
    targets: element,
    ...translateMap[direction],
    opacity: [0, 1],
    duration: 800,
    easing: 'easeOutCubic'
  });
};

export const scaleAnimation = (element: HTMLElement, initialScale: number = 0.8) => {
  return anime({
    targets: element,
    scale: [initialScale, 1],
    opacity: [0, 1],
    duration: 600,
    easing: 'easeOutBack'
  });
};

export const waveAnimation = (selector: string) => {
  const elements = document.querySelectorAll(selector);

  return anime({
    targets: elements,
    translateY: [0, -10, 0],
    delay: anime.stagger(100),
    duration: 600,
    easing: 'easeInOutQuad',
    loop: true
  });
};
