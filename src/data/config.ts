const config = {
  title: "Chandan Sharma | Full-Stack Developer",
  description: {
    long: "Explore the portfolio of Chandan Sharma, a full-stack developer and creative technologist specializing in interactive web experiences,Mobile Application, and innovative projects. Discover my latest work, including Coding Neural Micro Mini Finance, The Finance Pro,Krishco, and more. Let's build something amazing together!",
    short:
      "Discover the portfolio of Chandan Sharma, a full-stack developer creating interactive web experiences and innovative projects.",
  },
  keywords: [
    "Chandan",
    "portfolio",
    "full-stack developer",
    "creative technologist",
    "web development",
    "3D animations",
    "interactive websites",
    "Coding Ducks",
    "The Booking Desk",
    "Ghostchat",
    "web design",
    "GSAP",
    "React",
    "Next.js",
    "Spline",
    "Framer Motion",
  ],
  author: "Chandan Sharma",
  email: "chandansharma69217@gmail.com",
  site: "https://www.google.com",

  // for github stars button
  githubUsername: "chandan69217",
  githubRepo: "3d-portfolio",

  get ogImg() {
    return this.site + "/assets/seo/og-image.png";
  },
  social: {
    telegram: "https://t.me/chandan_03_09",
    linkedin: "https://www.linkedin.com/in/chandan-sharma-744083263/",
    instagram: "https://www.instagram.com/chandan_03_09/",
    facebook: "https://www.facebook.com/chandan.chandanraj.94/",
    github: "https://github.com/Chandan69217",
  },
};
export { config };
