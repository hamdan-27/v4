import React, { useEffect, useRef } from 'react';
import { StaticImage } from 'gatsby-plugin-image';
import styled from 'styled-components';
import { srConfig } from '@config';
import sr from '@utils/sr';
import { usePrefersReducedMotion } from '@hooks';

const StyledAboutSection = styled.section`
  max-width: 900px;

  .inner {
    display: grid;
    grid-template-columns: 3fr 2fr;
    grid-gap: 50px;

    @media (max-width: 768px) {
      display: block;
    }
  }
`;
const StyledText = styled.div`
  ul.skills-list {
    display: grid;
    grid-template-columns: repeat(2, minmax(140px, 200px));
    grid-gap: 0 10px;
    padding: 0;
    margin: 20px 0 0 0;
    overflow: hidden;
    list-style: none;

    li {
      position: relative;
      margin-bottom: 10px;
      padding-left: 20px;
      font-family: var(--font-mono);
      font-size: var(--fz-xs);

      &:before {
        content: '▹';
        position: absolute;
        left: 0;
        color: var(--accent);
        font-size: var(--fz-sm);
        line-height: 12px;
      }
    }
  }
`;
const StyledPic = styled.div`
  position: relative;
  max-width: 300px;

  @media (max-width: 768px) {
    margin: 50px auto 0;
    width: 70%;
  }

  .wrapper {
    ${({ theme }) => theme.mixins.boxShadow};
    display: block;
    position: relative;
    width: 100%;
    border-radius: var(--border-radius);
    background-color: var(--purple);

    &:hover,
    &:focus {
      outline: 0;
      transform: translate(-4px, -4px);

      &:after {
        transform: translate(8px, 8px);
      }

      .img {
        filter: none;
        mix-blend-mode: normal;
      }
    }

    .img {
      position: relative;
      border-radius: var(--border-radius);
      mix-blend-mode: multiply;
      filter: grayscale(100%) contrast(1);
      transition: var(--transition);
    }

    &:before,
    &:after {
      content: '';
      display: block;
      position: absolute;
      width: 100%;
      height: 100%;
      border-radius: var(--border-radius);
      transition: var(--transition);
    }

    &:before {
      top: 0;
      left: 0;
      background-color: var(--bg);
      mix-blend-mode: screen;
    }

    &:after {
      border: 2px solid var(--purple);
      top: 14px;
      left: 14px;
      z-index: -1;
    }
  }

  .tooltip {
    position: absolute;
    top: 0;
    left: 0;
    z-index: 2;
    padding: 8px 12px;
    border: 1px solid var(--accent);
    border-radius: var(--border-radius);
    background-color: var(--bg-light);
    color: var(--accent);
    font-family: var(--font-mono);
    font-size: var(--fz-xs);
    line-height: 1;
    white-space: nowrap;
    pointer-events: none;
    opacity: 0;
    transition: opacity 0.15s ease;

    &.visible {
      opacity: 1;
    }
  }
`;

const About = () => {
  const revealContainer = useRef(null);
  const picRef = useRef(null);
  const tooltipRef = useRef(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) {
      return;
    }

    sr.reveal(revealContainer.current, srConfig());
  }, []);

  // Moves the tooltip directly rather than through state, to avoid a render per mouse move
  const showTooltip = e => {
    if (e.pointerType === 'touch') {
      return;
    }
    const { left, top } = picRef.current.getBoundingClientRect();
    const x = e.clientX - left + 16;
    const y = e.clientY - top + 16;
    tooltipRef.current.style.transform = `translate(${x}px, ${y}px)`;
    tooltipRef.current.classList.add('visible');
  };

  const hideTooltip = () => tooltipRef.current.classList.remove('visible');

  const skills = [
    'Python',
    'TypeScript',
    'LangChain',
    'LangGraph',
    'FastAPI',
    'Django',
    'React',
    'Next.js',
    'SvelteKit',
    'PostgreSQL',
    'Supabase',
    'Docker',
  ];

  return (
    <StyledAboutSection id="about" ref={revealContainer}>
      <h2 className="numbered-heading">About Me</h2>

      <div className="inner">
        <StyledText>
          <div>
            <p>
              Hey there! I&apos;m Hamdan, a driven software engineer, passionate about AI and web
              development with hands-on experience gained through professional roles, client work
              and personal projects.
            </p>

            <p>
              My technical toolkit spans Python, TypeScript, and DevOps, allowing me to tackle
              complex challenges in backend development, NLP, and ML. I&apos;m eager to leverage my
              diverse skill set to create innovative technological solutions and make meaningful
              contributions in the AI and software engineering landscape.
            </p>

            {/* <p>
              I also recently{' '}
              <a href="https://www.newline.co/courses/build-a-spotify-connected-app">
                launched a course
              </a>{' '}
              that covers everything you need to build a web app with the Spotify API using Node
              &amp; React.
            </p> */}

            <p>Here are a few technologies I’ve been working with recently:</p>
          </div>

          <ul className="skills-list">
            {skills && skills.map((skill, i) => <li key={i}>{skill}</li>)}
          </ul>
        </StyledText>

        <StyledPic ref={picRef}>
          <div className="wrapper" onPointerMove={showTooltip} onPointerLeave={hideTooltip}>
            <StaticImage
              className="img"
              src="../../images/me.jpg"
              width={500}
              quality={95}
              formats={['AUTO', 'WEBP', 'AVIF']}
              alt="Headshot"
            />
          </div>
          <div className="tooltip" ref={tooltipRef} aria-hidden="true">
            That&apos;s me!
          </div>
        </StyledPic>
      </div>
    </StyledAboutSection>
  );
};

export default About;
