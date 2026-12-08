export const getResumeInfo = () => {
  return {
    basics: {
      name: "Nathan Tucker",
      website: "http://njtucker.dev/",
      location: {
        city: "West Des Moines",
        countryCode: "US",
        region: "Iowa",
      },
      profiles: [
        {
          network: "Linkedin",
          username: "ntuckertriplet",
          url: "https://www.linkedin.com/in/nathan-tucker-a74286161/",
        },
        {
          network: "Github",
          username: "ntuckertriplet",
          url: "https://github.com/ntuckertriplet",
        },
      ],
    },
    work: [
      {
        company: "MidAmerican Energy Company",
        position: "Software Engineer II",
        website: "https://www.midamericanenergy.com",
        startDate: "2025-10-06",
        endDate: "",
        highlights: [
          "Integrate Custom plugins into Oracle Cloud and Oracle Field Services",
          "Architect solutions and implement Oracle NMS into existing infrastructure",
        ],
      },
      {
        company: "Iowa Army National Guard",
        position: "All-Source Intelligence Analyst",
        website: "https://www.iowanationalguard.com",
        startDate: "2025-10-01",
        endDate: "",
        highlights: [
          "Produced intelligence assessments and threat analyses to support commanders and staff in planning and decision-making",
          "Evaluated conflicting information from multiple intelligence sources to develop data-driven assessments",
          "Collaborated with personnel and offices across multiple echelons to coordinate information and support mission objectives",
        ],
      },
      {
        company: "Wellmark BCBS",
        position: "Software Engineer",
        website: "https://wellmark.com",
        startDate: "2023-02-20",
        endDate: "2025-10-03",
        highlights: [
          "Support enterprise-wide authentication platforms and develop new, improved solutions",
          "Migrate existing software to the cloud in AWS, or reimplement as needed",
          "Worked in an Agile environment, releasing often to customers for software review and revision",
          "Created SSO SAML integrations for dozens of clients to utilize Wellmark as their SSO provider",
        ],
      },
      {
        company: "ISEAGE Research Lab",
        position: "Research Lab Assistant",
        website: "https://cdc.iseage.org",
        startDate: "2019-06-01",
        endDate: "2026-10-01",
        highlights: [
          "Managed/directed Cyber Defense Competitions for high school, community college, Iowa State, and international users",
          "Developed intentionally vulnerable applications and host systems",
          "Planned and executed several different system architectures and designs",
          "Managed releases and updates on Windows Server, Linux/BSD, ESXi, vCenter, and application code with Python and C#",
        ],
      },
      {
        company: "Lockheed Martin Skunkworks",
        position: "Software Engineer Associate",
        website:
          "https://www.lockheedmartin.com/en-us/who-we-are/business-areas/aeronautics/skunkworks.html",
        startDate: "2022-06-20",
        endDate: "2023-02-16",
        highlights: [
          "Researched and developed network-level protocols for devices to interact with, focusing on extreme modularity and adaptability",
          "Built on top of existing code frameworks to develop user interfaces in Lua and OpenGL",
          "Worked in an Agile environment, releasing often to customers for software review and revision",
          "Interfaced with external companies to ensure alignment of goals",
        ],
      },
      {
        company: "NCS Pearson",
        position: "SRE Intern/React Developer",
        website: "https://pearson.com/",
        startDate: "2021-06-01",
        endDate: "2021-10-01",
        highlights: [
          "Develop a full stack application in AWS with AWS Amplify, utilizing Lambda functions, Dynamo DB, all from a React TS app in ECS",
          "Enterprise unit testing and dev ops with Jira, Bitbucket, and pipelines to test/deploy code to the cloud",
          "Add new features to application following industry best practices and styles while adding security and reliability to the project",
        ],
      },
      {
        company: "NCS Pearson",
        position: "SecOps Intern",
        website: "https://pearson.com/",
        startDate: "2019-06-01",
        endDate: "2020-08-14",
        highlights: [
          "Saved 10-15 hrs/week by making creating Django + Celery tool to centralize information from Acunetix, Blackduck, and Checkmarx",
          "Create and utilize tools to automate mass scanning of Pearson assets, conduct manual vulnerability assessments based on the results",
          "Utilize AWS Console as well as AWS CLI to interact with and secure AWS instances, later used python scripts with boto3",
          "Automate security infrastructure and deployment with Terraform and Cloudformation templates",
          "Experiment with open source penetration testing tools and frameworks to exploit vulnerabilities",
          "Use vulnerability and networking analysis tools such as OWASP ZAP Web App fuzzer, Burpsuite, Wireshark, and command line utilities",
        ],
      },
    ],
    projects: [
      {
        name: "Ground Station",
        type: "Personal Project",
        highlights: [
          "A custom-made Ground Station for a homemade and homebuilt drone and for amateur high-power rockets",
          "Built with pygame for UI, uses a DualSense Playstation controller as the user input",
          "Processes and displays status of Air Vehicle sent via a custom network protocol based on RTP",
        ],
        technologies: ["Python", "pygame", "UI/UX", "Packet design", "Arduino"],
      },
      {
        name: "Control Theory/State-Space Design",
        type: "Personal Project",
        highlights: [
          "A series of instruction and applied projects to experiment with and learn state-space design",
          "Applied in C/C++ programming in toy examples, and in real-world model rocketry and UAVs",
          "Developed/tuned Kalman Filters to ensure accurate spacial awareness given GPS, Accelerometer, and IMU sensors",
        ],
        technologies: ["C/C++", "Arduino", "I2C Bus", "SPI Bus"],
      },
      {
        name: "Air Vehicle Avionics",
        type: "Personal Project",
        highlights: [
          "Custom-designed and hand-soldered PCBs using COTS microcontrollers and sensors",
          "3D-printed avionics bays to fit in different size rockets and onto UAVs",
          "Arduino-compatible code written to communicate with sensors over I2C, SPI, and Serial over RF between AV and Ground Station",
          "Software written using concepts learned from State-Space Design and Methods",
        ],
        technologies: [
          "KiCad PCB Design",
          "Circuit Design",
          "Fusion 360",
          "Arduino",
          "C/C++",
          "I2C Bus",
          "SPI Bus",
          "Kalman Filtering",
        ],
      },
      {
        name: "libdatastructures",
        type: "Personal Project",
        highlights: [
          "A statically compiled, generic data structures library for me to use in later projects",
        ],
        technologies: [
          "C/C++",
          "Static library packaging/distribution",
          "Memory-management",
        ],
      },
      {
        name: "SelecTunes",
        type: "School Project",
        highlights: [
          "An app that allows the party to vote on the next song",
          "Built on top of ASP.NET Core in C# with PostgreSQL/Entity Framework as the backing database with a Redis cache layer",
        ],
        technologies: [
          "ASP.NET Core",
          "C#",
          "DB Admin",
          "PostgreSQL",
          "Redis",
          "Entity Framework",
        ],
      },
      {
        name: "QuestBoard",
        type: "School Project",
        highlights: [
          "A kanban-style board with a gameified twist to increase fun and productivity",
          "Built on top of ASP.NET Core in C# with PostgreSQL/Entity Framework as the backing database",
        ],
        technologies: [
          "ASP.NET Core",
          "C#",
          "DB Admin",
          "PostgreSQL",
          "Entity Framework",
          "JSON API Design",
        ],
      },
      {
        name: "njtucker.dev",
        type: "Personal Project",
        highlights: [
          "This is the repo for my public site that you are viewing right now!",
          "Built using TS/NextJS/Tailwind CSS and deployed on Vercel",
        ],
        technologies: [
          "Next JS",
          "React JS",
          "TypeScript",
          "JavaScript",
          "Material UI",
          "Tailwind CSS",
          "Vercel",
        ],
      },
      {
        name: "LEGv8 Disassembler",
        type: "School Project",
        highlights: [
          "Python project to read in assembled and linked machine code and convert it back (as best as possible) to LEGv8 assembly, a slimmer version of ARM.",
        ],
        technologies: [
          "ARM",
          "LEGv8",
          "Python",
          "Assembly",
          "Reverse Engineering",
        ],
      },
    ],
    education: [
      {
        institution: "University of Iowa",
        area: "Finance/Business",
        studyType: "Masters of Finance, Masters of Business Administration",
        startDate: "2027-01-20",
        endDate: "",
        gpa: "3.34",
      },
      {
        institution: "Iowa State University",
        area: "Software Engineering",
        studyType: "Bachelor of Science",
        startDate: "2018-08-01",
        endDate: "2022-05-01",
        gpa: "3.34",
      },
    ],
  };
};
