// Personal details. Edit the values here; no component code needs to change.
import photo from "../assets/profile.png";

const profile = {
  name: "Shubham Kumar",
  title: "Frontend Developer",
  intro:
    "I am a Frontend Developer with 1 year of hands-on experience in web design and development, producing quality work.",
  photo,
  photoAlt: "Portrait of Shubham Kumar in a maroon blazer and red tie",
  about: [
    "I am a results-oriented software developer with one year of hands-on experience delivering high-quality web applications. I have a strong foundation in frontend technologies and have worked through the full Software Development Life Cycle.",
    "I enjoy leading and motivating teams toward project goals, and I pick up new concepts and technologies quickly, so I adapt smoothly as project needs change.",
  ],
  // Short highlights shown on the About section. Taken from the resume.
  highlights: [
    { value: "1 yr", label: "Hands-on experience" },
    { value: "50+", label: "Features shipped" },
    { value: "8.31", label: "B.Tech CGPA (out of 10)" },
    { value: "2x", label: "GATE CS & IT qualified" },
  ],
  email: "sk90607@gmail.com",
  phone: "+916201417083",
  location: "[ADD LOCATION]",
  resumeUrl: "ShubhamKumar_Resume.pdf", // put your PDF in the public/ folder with this name
  links: {
    linkedin: "http://www.linkedin.com/in/shubhamkumar28",
    github: "[ADD GITHUB LINK]",
  },
};

export default profile;
