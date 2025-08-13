gsap.from(".letters1 li", {
  x: -50,
  delay: 0.5,
  opacity: 0,
  duration: 1,
  stagger: 0.5,
  onComplete: () => {
    gsap.to(".letters2 li", {
      opacity: 1,
      duration: 1,
      stagger: 0.5,
      ease: "power1.inOut",
      onComplete: () => {
        gsap.to(".letters3 li", {
          opacity: 1,
          duration: 1,
          stagger: 0.5,
          ease: "power1.inOut",
          onComplete: () => {
            gsap.to("letters1 li, .letters2 li, .letters3 li", {
              opacity: 0,
              duration: 1,
              stagger: 0.5,
              ease: "power1.inOut",
              onComplete: () => {
                gsap.to(".letters1 li", {
                  x: -50,
                  delay: 0.5,
                  opacity: 0,
                  duration: 1,
                });
              },
            });
          },
        });
      },
    });
  },
});

gsap.from(".box", {
  delay: 20,
  height: 0,
  duration: 1,
  ease: "power1.inOut",
  onComplete: () => {
    gsap.to(".letters4 li", {
      opacity: 1,
      duration: 0.3,
      stagger: 0.3,
      ease: "power1.inOut",
      onComplete: () => {
        gsap.to(".letters4 li", {
          opacity: 0,
          duration: 0.3,
          stagger: 0.3,
          ease: "power1.inOut",
          onComplete: () => {
            gsap.to(".box", {
              height: 0,
              duration: 1,
              ease: "power1.inOut",
            });
          },
        });
      },
    });
  },
});

gsap.to(".intro", {
  delay: 28, //28
  opacity: 1,
  duration: 1,
  ease: "power1.inOut",
  onComplete: () => {
    gsap.to(".intro", {
      fontSize: "1.5rem",
      width: "10dvw",
      height: "10dvh",
      x: "5dvw",
      duration: 1,
      ease: "power1.inOut",
      onComplete: () => {
        gsap.to(".galery", {
          opacity: 1,
          display: "flex",
          duration: 1,
          ease: "power1.inOut",
          onComplete: () => {
            gsap.to(".galery .card17", {
              opacity: 1,
              duration: 0.5,
              ease: "power3.inOut",
              stagger: 0.5,
              onComplete: () => {
                gsap.to(".galery .card17", {
                  delay: 10,
                  display: "none",
                  duration: 1,
                  opacity: 0,
                  ease: "power1.inOut",
                  stagger: 0.5,
                  onComplete: () => [
                    gsap.to(".intro", {
                      opacity: 0,
                      duration: 1,
                      onComplete: () => {
                        gsap.to(".trunOff", {
                          opacity: 1,
                          ease: "power1.in",
                          duration: 1
                        });
                      },
                    }),
                  ],
                });
              },
            });
          },
        });
      },
    });
  },
});
