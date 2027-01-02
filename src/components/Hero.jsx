import React from 'react'
import { Github, Linkedin } from '../Icons'
import matrixPortrait from '../img/matrix_portrait.svg'
import { SkillCube } from './SkillCube'
import "./Hero.scss"

const Hero = () => {
  return (
    <>
      <section className="heroContainer">
        <div className="heroVisual">
          <SkillCube />
        </div>

        <div className="heroContent">
          {/* <img
            className="heroPortrait"
            src={matrixPortrait}
            alt="Matrix-style portrait of James Ramputh"
          /> */}
          <p className="heroEyebrow">Front-End Engineering · UX Design</p>
          <h1>James<br />Ramputh</h1>
          <p className="heroRole">Front End Software Engineer</p>
        </div>
      </section>

      <div className="heroNavWrap">
        <nav className="heroNav" aria-label="Social links">
          <a target="_blank" rel="noreferrer" href="https://www.linkedin.com/in/jamesramputh" title="My LinkedIn">
            LinkedIn
            <Linkedin width="16px" height="16px" />
          </a>
          <a target="_blank" rel="noreferrer" href="https://github.com/jamesramputh" title="My Github">
            GitHub
            <Github width="16px" height="16px" />
          </a>
        </nav>
      </div>
    </>
  )
}

export { Hero }
