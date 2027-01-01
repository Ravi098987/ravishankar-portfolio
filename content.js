const portfolio = {
  name: "Ravishankar Singh",
  role: "Java Full Stack Developer",
  intro: "I build backend services and real-time applications. At Bluestock, I led a team of 10 to launch an IPO listing platform.",
  location: "Bengaluru, India",
  bio: "I work across the stack, from PostgreSQL queries to React dashboards. I use Kafka and RabbitMQ to connect services and deploy them on AWS with Docker.",
  skills: {
    Languages:["Java","Python","C++","JavaScript","TypeScript"],
    Backend:["REST APIs","Microservices","Event-driven architecture","NGINX","JWT","OAuth2","Node.js","Express"],
    Messaging:["Kafka","RabbitMQ","Redis"],
    Databases:["PostgreSQL","MySQL","MongoDB","Prisma ORM","Query optimization"],
    Frontend:["Angular","React","Next.js","HTML","CSS","Tailwind"],
    "Cloud & DevOps":["Docker","AWS EC2","Amazon S3","GitHub Actions","Jenkins","CI/CD"],
    Practices:["Agile","Scrum","SDLC","Unit testing","Code reviews","Production support","Monitoring"]
  },
  email: "singhravi2248@gmail.com",
  profiles: {
    GitHub:"https://github.com/Ravi098987",
    LinkedIn:"https://linkedin.com/in/ravi101",
    LeetCode:"https://leetcode.com/u/ravisingh123456/"
  },
  // EDIT PROJECT LINKS HERE. Paste full HTTPS URLs between quotes. Empty values disable the corresponding buttons.
  projects: [
    {name:"Job Portal",summary:"Improved query speed by 35% with PostgreSQL and Prisma tuning.",type:"Recruiting platform",stack:"Next.js · Kafka · PostgreSQL",
     githubUrl: "",
     liveDemoUrl: "",
     detail:"I built separate services for authentication, jobs and applications, using Kafka to pass events between them. I added role-based access, job recommendations and an analytics dashboard. Tuning PostgreSQL queries with Prisma improved query speed by 35%."},
    {name:"Real-Time Chat App",summary:"Delivered messages in under 20 ms using Socket.IO and Redis.",type:"Messaging",stack:"Socket.IO · RabbitMQ · Redis",
     githubUrl: "",
     liveDemoUrl: "",
     detail:"I used Socket.IO and Redis to track who was online and deliver messages in under 20 ms. RabbitMQ handled message queues. I deployed the services in Docker on AWS and used NGINX to route traffic across instances."},
    {name:"Blog App",summary:"Reduced read latency by 40% with Redis caching.",type:"Publishing",stack:"RabbitMQ · Redis · Google OAuth2",
     githubUrl: "",
     liveDemoUrl: "",
     detail:"I connected posts, users and comments through RabbitMQ and added Google sign-in, moderation tools and automatic draft saving. Caching reads in Redis reduced read latency by 40%."}
  ],
  experience: [
    ["MindMatrix Ed","Android Development Intern","Feb – Jul 2026","I built screens and core features for a railway app and worked with the team to test and refine them.","Android · Agile · Testing"],
    ["EazyByts","Full Stack Developer Intern","Aug – Oct 2025","I built a live stock dashboard with Angular and React and developed the Node.js backend for a trading simulator, improving engagement by 20%. Caching and performance tuning improved UI responsiveness by 25%.","Angular · React · Node.js · REST APIs"],
    ["Bluestock","Software Engineering Intern & Team Lead","Mar – Jul 2025","I led architecture and API design for the IPO platform. Our REST services improved API performance by 30%, and deploying Docker containers on AWS EC2 reduced downtime by 20%. I also implemented JWT authentication, secure file access and live IPO analytics.","PostgreSQL · JWT · Docker · AWS EC2"]
  ],
  education:"B.E. in Computer Science · HKBK College of Engineering, Bengaluru · 2022–2026 · CGPA 8.4/10",
  achievements:["Led both the mini and major projects at HKBK College of Engineering.","Ranked 130th out of 6,000 in a data structures and algorithms contest.","Earned global rank 13,944 in TCS CodeVita Season 13.","Solved 300+ LeetCode problems and ranked in the top 15%.","Placed 64th among 6,000+ participants in Code Clash.","Reached the top 10 in Frontend Battle 2.0 at IIT Bhubaneswar."]
};
