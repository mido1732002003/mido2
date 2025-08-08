// University Data Model
const universityData = {
  faculties: [
    {
      name: "Faculty of Medicine",
      image: "images/medicine.jpg",
      majors: [
        {
          name: "General Medicine",
          years: [
            {
              name: "Year 1",
              courses: [
                { name: "Anatomy Basics", book: { title: "Introduction to Anatomy", cover: "images/anatomy.jpg" } },
                { name: "Physiology I", book: { title: "Physiology Made Easy", cover: "images/physiology.jpg" } },
                { name: "Medical Ethics", book: { title: "Ethics in Medicine", cover: "images/ethics.jpg" } },
                { name: "Biochemistry I", book: { title: "Fundamentals of Biochemistry", cover: "images/biochem.jpg" } }
              ]
            },
            {
              name: "Year 2",
              courses: [
                { name: "Pathology", book: { title: "General Pathology", cover: "images/pathology.jpg" } },
                { name: "Pharmacology", book: { title: "Clinical Pharmacology", cover: "images/pharmacology.jpg" } },
                { name: "Microbiology", book: { title: "Medical Microbiology", cover: "images/microbiology.jpg" } },
                { name: "Clinical Skills", book: { title: "Clinical Examination", cover: "images/clinical.jpg" } }
              ]
            },
            {
              name: "Year 3",
              courses: [
                { name: "Internal Medicine", book: { title: "Davidson's Medicine", cover: "images/internal.jpg" } },
                { name: "Surgery Basics", book: { title: "Principles of Surgery", cover: "images/surgery.jpg" } },
                { name: "Pediatrics", book: { title: "Nelson Pediatrics", cover: "images/pediatrics.jpg" } },
                { name: "Obstetrics", book: { title: "Williams Obstetrics", cover: "images/obstetrics.jpg" } }
              ]
            },
            {
              name: "Year 4",
              courses: [
                { name: "Psychiatry", book: { title: "Kaplan Psychiatry", cover: "images/psychiatry.jpg" } },
                { name: "Dermatology", book: { title: "Clinical Dermatology", cover: "images/dermatology.jpg" } },
                { name: "Radiology", book: { title: "Diagnostic Imaging", cover: "images/radiology.jpg" } },
                { name: "Emergency Medicine", book: { title: "Emergency Care", cover: "images/emergency.jpg" } }
              ]
            },
            {
              name: "Year 5",
              courses: [
                { name: "Clinical Rotations", book: { title: "Clinical Medicine Handbook", cover: "images/rotations.jpg" } },
                { name: "Research Methods", book: { title: "Medical Research", cover: "images/research.jpg" } },
                { name: "Medical Law", book: { title: "Healthcare Law", cover: "images/law.jpg" } },
                { name: "Internship Prep", book: { title: "Internship Guide", cover: "images/internship.jpg" } }
              ]
            }
          ]
        },
        {
          name: "Dental Medicine",
          years: [
            {
              name: "Year 1",
              courses: [
                { name: "Dental Anatomy", book: { title: "Dental Anatomy Guide", cover: "images/dental-anatomy.jpg" } },
                { name: "Oral Biology", book: { title: "Oral Biology Basics", cover: "images/oral-bio.jpg" } },
                { name: "Dental Materials", book: { title: "Dental Materials Science", cover: "images/dental-materials.jpg" } },
                { name: "Preventive Dentistry", book: { title: "Prevention in Dentistry", cover: "images/preventive.jpg" } }
              ]
            },
            {
              name: "Year 2",
              courses: [
                { name: "Restorative Dentistry", book: { title: "Modern Restorations", cover: "images/restorative.jpg" } },
                { name: "Endodontics", book: { title: "Root Canal Therapy", cover: "images/endo.jpg" } },
                { name: "Periodontics", book: { title: "Gum Disease Treatment", cover: "images/perio.jpg" } },
                { name: "Prosthodontics", book: { title: "Dental Prosthetics", cover: "images/prostho.jpg" } }
              ]
            },
            {
              name: "Year 3",
              courses: [
                { name: "Oral Surgery", book: { title: "Oral Surgery Principles", cover: "images/oral-surgery.jpg" } },
                { name: "Orthodontics", book: { title: "Modern Orthodontics", cover: "images/ortho.jpg" } },
                { name: "Pediatric Dentistry", book: { title: "Children's Dentistry", cover: "images/pedo.jpg" } },
                { name: "Oral Pathology", book: { title: "Oral Disease Diagnosis", cover: "images/oral-path.jpg" } }
              ]
            },
            {
              name: "Year 4",
              courses: [
                { name: "Clinical Practice I", book: { title: "Clinical Dentistry", cover: "images/clinical-dental.jpg" } },
                { name: "Dental Radiology", book: { title: "Dental Imaging", cover: "images/dental-radio.jpg" } },
                { name: "Practice Management", book: { title: "Dental Practice Guide", cover: "images/practice.jpg" } },
                { name: "Advanced Techniques", book: { title: "Advanced Dental Procedures", cover: "images/advanced.jpg" } }
              ]
            },
            {
              name: "Year 5",
              courses: [
                { name: "Clinical Practice II", book: { title: "Advanced Clinical Skills", cover: "images/clinical2.jpg" } },
                { name: "Dental Research", book: { title: "Research in Dentistry", cover: "images/dental-research.jpg" } },
                { name: "Community Dentistry", book: { title: "Public Oral Health", cover: "images/community.jpg" } },
                { name: "Board Preparation", book: { title: "Dental Board Review", cover: "images/board.jpg" } }
              ]
            }
          ]
        }
      ]
    },
    {
      name: "Faculty of Engineering",
      image: "images/engineering.jpg",
      majors: [
        {
          name: "Computer Engineering",
          years: [
            {
              name: "Year 1",
              courses: [
                { name: "Programming Fundamentals", book: { title: "Introduction to Programming", cover: "images/programming.jpg" } },
                { name: "Digital Logic", book: { title: "Digital Design", cover: "images/digital.jpg" } },
                { name: "Calculus I", book: { title: "Engineering Mathematics", cover: "images/calculus.jpg" } },
                { name: "Physics for Engineers", book: { title: "Engineering Physics", cover: "images/physics.jpg" } }
              ]
            },
            {
              name: "Year 2",
              courses: [
                { name: "Data Structures", book: { title: "Data Structures & Algorithms", cover: "images/data-structures.jpg" } },
                { name: "Computer Architecture", book: { title: "Computer Organization", cover: "images/architecture.jpg" } },
                { name: "Operating Systems", book: { title: "Modern Operating Systems", cover: "images/os.jpg" } },
                { name: "Database Systems", book: { title: "Database Management", cover: "images/database.jpg" } }
              ]
            },
            {
              name: "Year 3",
              courses: [
                { name: "Software Engineering", book: { title: "Software Engineering Principles", cover: "images/software-eng.jpg" } },
                { name: "Computer Networks", book: { title: "Networking Fundamentals", cover: "images/networks.jpg" } },
                { name: "Web Development", book: { title: "Full Stack Development", cover: "images/web-dev.jpg" } },
                { name: "Embedded Systems", book: { title: "Embedded System Design", cover: "images/embedded.jpg" } }
              ]
            },
            {
              name: "Year 4",
              courses: [
                { name: "Artificial Intelligence", book: { title: "AI: A Modern Approach", cover: "images/ai-book.jpg" } },
                { name: "Machine Learning", book: { title: "Pattern Recognition", cover: "images/ml.jpg" } },
                { name: "Cybersecurity", book: { title: "Network Security", cover: "images/security.jpg" } },
                { name: "Cloud Computing", book: { title: "Cloud Architecture", cover: "images/cloud.jpg" } }
              ]
            },
            {
              name: "Year 5",
              courses: [
                { name: "Capstone Project", book: { title: "Project Management", cover: "images/capstone.jpg" } },
                { name: "Advanced Topics", book: { title: "Emerging Technologies", cover: "images/advanced-tech.jpg" } },
                { name: "Professional Ethics", book: { title: "Engineering Ethics", cover: "images/ethics-eng.jpg" } },
                { name: "Industry Training", book: { title: "Professional Development", cover: "images/training.jpg" } }
              ]
            }
          ]
        },
        {
          name: "Civil Engineering",
          years: [
            {
              name: "Year 1",
              courses: [
                { name: "Engineering Drawing", book: { title: "Technical Drawing", cover: "images/drawing.jpg" } },
                { name: "Statics", book: { title: "Engineering Mechanics", cover: "images/statics.jpg" } },
                { name: "Materials Science", book: { title: "Construction Materials", cover: "images/materials.jpg" } },
                { name: "Surveying", book: { title: "Land Surveying", cover: "images/surveying.jpg" } }
              ]
            },
            {
              name: "Year 2",
              courses: [
                { name: "Structural Analysis", book: { title: "Structural Engineering", cover: "images/structural.jpg" } },
                { name: "Fluid Mechanics", book: { title: "Hydraulics", cover: "images/fluid.jpg" } },
                { name: "Soil Mechanics", book: { title: "Geotechnical Engineering", cover: "images/soil.jpg" } },
                { name: "Transportation", book: { title: "Highway Engineering", cover: "images/transport.jpg" } }
              ]
            },
            {
              name: "Year 3",
              courses: [
                { name: "Concrete Design", book: { title: "Reinforced Concrete", cover: "images/concrete.jpg" } },
                { name: "Steel Design", book: { title: "Steel Structures", cover: "images/steel.jpg" } },
                { name: "Environmental Eng", book: { title: "Water Treatment", cover: "images/environmental.jpg" } },
                { name: "Construction Mgmt", book: { title: "Project Management", cover: "images/construction.jpg" } }
              ]
            },
            {
              name: "Year 4",
              courses: [
                { name: "Advanced Structures", book: { title: "Structural Dynamics", cover: "images/advanced-struct.jpg" } },
                { name: "Foundation Design", book: { title: "Deep Foundations", cover: "images/foundation.jpg" } },
                { name: "Bridge Engineering", book: { title: "Bridge Design", cover: "images/bridge.jpg" } },
                { name: "Earthquake Eng", book: { title: "Seismic Design", cover: "images/earthquake.jpg" } }
              ]
            },
            {
              name: "Year 5",
              courses: [
                { name: "Design Project", book: { title: "Integrated Design", cover: "images/design-project.jpg" } },
                { name: "Sustainability", book: { title: "Green Building", cover: "images/sustainability.jpg" } },
                { name: "Professional Practice", book: { title: "Civil Engineering Practice", cover: "images/practice-civil.jpg" } },
                { name: "Field Experience", book: { title: "Site Engineering", cover: "images/field.jpg" } }
              ]
            }
          ]
        },
        {
          name: "Electrical Engineering",
          years: [
            {
              name: "Year 1",
              courses: [
                { name: "Circuit Analysis", book: { title: "Electric Circuits", cover: "images/circuits.jpg" } },
                { name: "Electronics I", book: { title: "Electronic Devices", cover: "images/electronics.jpg" } },
                { name: "Electromagnetics", book: { title: "Field Theory", cover: "images/electromagnetics.jpg" } },
                { name: "Programming", book: { title: "C++ for Engineers", cover: "images/cpp.jpg" } }
              ]
            },
            {
              name: "Year 2",
              courses: [
                { name: "Digital Systems", book: { title: "Digital Electronics", cover: "images/digital-sys.jpg" } },
                { name: "Signals & Systems", book: { title: "Signal Processing", cover: "images/signals.jpg" } },
                { name: "Power Systems", book: { title: "Electrical Power", cover: "images/power.jpg" } },
                { name: "Control Systems", book: { title: "Control Engineering", cover: "images/control.jpg" } }
              ]
            },
            {
              name: "Year 3",
              courses: [
                { name: "Microprocessors", book: { title: "Microcontroller Design", cover: "images/micro.jpg" } },
                { name: "Communications", book: { title: "Communication Systems", cover: "images/comm.jpg" } },
                { name: "Power Electronics", book: { title: "Power Converters", cover: "images/power-elec.jpg" } },
                { name: "Instrumentation", book: { title: "Measurement Systems", cover: "images/instrumentation.jpg" } }
              ]
            },
            {
              name: "Year 4",
              courses: [
                { name: "Renewable Energy", book: { title: "Solar & Wind Power", cover: "images/renewable.jpg" } },
                { name: "Smart Grids", book: { title: "Grid Modernization", cover: "images/smart-grid.jpg" } },
                { name: "Robotics", book: { title: "Robot Design", cover: "images/robotics.jpg" } },
                { name: "IoT Systems", book: { title: "Internet of Things", cover: "images/iot.jpg" } }
              ]
            },
            {
              name: "Year 5",
              courses: [
                { name: "Senior Design", book: { title: "Design Projects", cover: "images/senior-design.jpg" } },
                { name: "Power Quality", book: { title: "Power System Analysis", cover: "images/power-quality.jpg" } },
                { name: "Industry Standards", book: { title: "IEEE Standards", cover: "images/standards.jpg" } },
                { name: "Internship", book: { title: "Industrial Training", cover: "images/internship-ee.jpg" } }
              ]
            }
          ]
        }
      ]
    },
    {
      name: "Faculty of Pharmacy",
      image: "images/pharmacy.jpg",
      majors: [
        {
          name: "Clinical Pharmacy",
          years: [
            {
              name: "Year 1",
              courses: [
                { name: "Pharmaceutical Chemistry", book: { title: "Medicinal Chemistry", cover: "images/pharm-chem.jpg" } },
                { name: "Pharmacology I", book: { title: "Basic Pharmacology", cover: "images/pharm1.jpg" } },
                { name: "Anatomy & Physiology", book: { title: "Human Body Systems", cover: "images/anatomy-pharm.jpg" } },
                { name: "Pharmacy Practice", book: { title: "Introduction to Pharmacy", cover: "images/pharm-practice.jpg" } }
              ]
            },
            {
              name: "Year 2",
              courses: [
                { name: "Pharmacology II", book: { title: "Clinical Pharmacology", cover: "images/pharm2.jpg" } },
                { name: "Pharmaceutics", book: { title: "Drug Formulation", cover: "images/pharmaceutics.jpg" } },
                { name: "Pharmacognosy", book: { title: "Natural Products", cover: "images/pharmacognosy.jpg" } },
                { name: "Biochemistry", book: { title: "Pharmaceutical Biochemistry", cover: "images/biochem-pharm.jpg" } }
              ]
            },
            {
              name: "Year 3",
              courses: [
                { name: "Clinical Pharmacy", book: { title: "Patient Care", cover: "images/clinical-pharm.jpg" } },
                { name: "Pharmacotherapy", book: { title: "Disease Management", cover: "images/pharmacotherapy.jpg" } },
                { name: "Hospital Pharmacy", book: { title: "Institutional Practice", cover: "images/hospital-pharm.jpg" } },
                { name: "Drug Interactions", book: { title: "Drug Safety", cover: "images/interactions.jpg" } }
              ]
            },
            {
              name: "Year 4",
              courses: [
                { name: "Advanced Therapeutics", book: { title: "Specialized Care", cover: "images/therapeutics.jpg" } },
                { name: "Pharmacy Management", book: { title: "Healthcare Management", cover: "images/pharm-mgmt.jpg" } },
                { name: "Research Methods", book: { title: "Pharmaceutical Research", cover: "images/pharm-research.jpg" } },
                { name: "Clinical Rotations", book: { title: "Practical Training", cover: "images/rotations-pharm.jpg" } }
              ]
            },
            {
              name: "Year 5",
              courses: [
                { name: "Advanced Practice", book: { title: "Clinical Excellence", cover: "images/advanced-pharm.jpg" } },
                { name: "Pharmacy Law", book: { title: "Legal & Ethical Issues", cover: "images/pharm-law.jpg" } },
                { name: "Specialization", book: { title: "Specialty Pharmacy", cover: "images/specialty.jpg" } },
                { name: "Board Preparation", book: { title: "Licensure Review", cover: "images/board-pharm.jpg" } }
              ]
            }
          ]
        }
      ]
    },
    {
      name: "Faculty of Artificial Intelligence",
      image: "images/ai.jpg",
      majors: [
        {
          name: "AI & Machine Learning",
          years: [
            {
              name: "Year 1",
              courses: [
                { name: "Python Programming", book: { title: "Python for AI", cover: "images/python.jpg" } },
                { name: "Linear Algebra", book: { title: "Mathematics for ML", cover: "images/linear.jpg" } },
                { name: "Statistics", book: { title: "Statistical Learning", cover: "images/stats.jpg" } },
                { name: "Introduction to AI", book: { title: "AI Fundamentals", cover: "images/ai-intro.jpg" } }
              ]
            },
            {
              name: "Year 2",
              courses: [
                { name: "Machine Learning", book: { title: "ML Algorithms", cover: "images/ml-algo.jpg" } },
                { name: "Deep Learning", book: { title: "Neural Networks", cover: "images/deep.jpg" } },
                { name: "Data Science", book: { title: "Data Analysis", cover: "images/data-science.jpg" } },
                { name: "Computer Vision", book: { title: "Image Processing", cover: "images/vision.jpg" } }
              ]
            },
            {
              name: "Year 3",
              courses: [
                { name: "Natural Language Processing", book: { title: "NLP Techniques", cover: "images/nlp.jpg" } },
                { name: "Reinforcement Learning", book: { title: "RL Algorithms", cover: "images/rl.jpg" } },
                { name: "AI Ethics", book: { title: "Ethical AI", cover: "images/ai-ethics.jpg" } },
                { name: "Big Data", book: { title: "Data Engineering", cover: "images/big-data.jpg" } }
              ]
            },
            {
              name: "Year 4",
              courses: [
                { name: "Advanced AI", book: { title: "Cutting-edge AI", cover: "images/advanced-ai.jpg" } },
                { name: "AI in Healthcare", book: { title: "Medical AI", cover: "images/ai-health.jpg" } },
                { name: "Robotics & AI", book: { title: "Intelligent Robots", cover: "images/ai-robotics.jpg" } },
                { name: "AI Research", book: { title: "Research Methods", cover: "images/ai-research.jpg" } }
              ]
            },
            {
              name: "Year 5",
              courses: [
                { name: "AI Project", book: { title: "Capstone Project", cover: "images/ai-project.jpg" } },
                { name: "AI Business", book: { title: "AI Strategy", cover: "images/ai-business.jpg" } },
                { name: "Future of AI", book: { title: "Emerging Trends", cover: "images/future-ai.jpg" } },
                { name: "Industry Placement", book: { title: "Professional AI", cover: "images/ai-industry.jpg" } }
              ]
            }
          ]
        },
        {
          name: "Data Science",
          years: [
            {
              name: "Year 1",
              courses: [
                { name: "Programming Basics", book: { title: "Coding for Data", cover: "images/prog-data.jpg" } },
                { name: "Mathematics", book: { title: "Math for Data Science", cover: "images/math-data.jpg" } },
                { name: "Database Fundamentals", book: { title: "SQL & NoSQL", cover: "images/db-data.jpg" } },
                { name: "Data Visualization", book: { title: "Visual Analytics", cover: "images/viz.jpg" } }
              ]
            },
            {
              name: "Year 2",
              courses: [
                { name: "Statistical Analysis", book: { title: "Applied Statistics", cover: "images/stat-analysis.jpg" } },
                { name: "Data Mining", book: { title: "Pattern Discovery", cover: "images/mining.jpg" } },
                { name: "Machine Learning", book: { title: "ML for Data Science", cover: "images/ml-data.jpg" } },
                { name: "Data Warehousing", book: { title: "Data Architecture", cover: "images/warehouse.jpg" } }
              ]
            },
            {
              name: "Year 3",
              courses: [
                { name: "Big Data Analytics", book: { title: "Hadoop & Spark", cover: "images/big-analytics.jpg" } },
                { name: "Predictive Modeling", book: { title: "Forecasting Methods", cover: "images/predictive.jpg" } },
                { name: "Text Analytics", book: { title: "Text Mining", cover: "images/text.jpg" } },
                { name: "Cloud Analytics", book: { title: "Cloud Platforms", cover: "images/cloud-analytics.jpg" } }
              ]
            },
            {
              name: "Year 4",
              courses: [
                { name: "Advanced Analytics", book: { title: "Complex Analysis", cover: "images/advanced-analytics.jpg" } },
                { name: "Business Intelligence", book: { title: "BI Systems", cover: "images/bi.jpg" } },
                { name: "Data Governance", book: { title: "Data Management", cover: "images/governance.jpg" } },
                { name: "Industry Projects", book: { title: "Real-world Data", cover: "images/industry-data.jpg" } }
              ]
            },
            {
              name: "Year 5",
              courses: [
                { name: "Data Science Capstone", book: { title: "Final Project", cover: "images/ds-capstone.jpg" } },
                { name: "Data Ethics", book: { title: "Privacy & Security", cover: "images/data-ethics.jpg" } },
                { name: "Emerging Technologies", book: { title: "Future Trends", cover: "images/emerging-data.jpg" } },
                { name: "Professional Practice", book: { title: "Career Development", cover: "images/prof-data.jpg" } }
              ]
            }
          ]
        }
      ]
    },
    {
      name: "Faculty of Computer Science",
      image: "images/compsci.jpg",
      majors: [
        {
          name: "Software Engineering",
          years: [
            {
              name: "Year 1",
              courses: [
                { name: "Programming I", book: { title: "Java Programming", cover: "images/java.jpg" } },
                { name: "Web Basics", book: { title: "HTML/CSS/JS", cover: "images/web-basics.jpg" } },
                { name: "Discrete Math", book: { title: "Mathematical Foundations", cover: "images/discrete.jpg" } },
                { name: "Computer Fundamentals", book: { title: "Computing Basics", cover: "images/fundamentals.jpg" } }
              ]
            },
            {
              name: "Year 2",
              courses: [
                { name: "Object-Oriented Design", book: { title: "OOP Principles", cover: "images/oop.jpg" } },
                { name: "Algorithms", book: { title: "Algorithm Design", cover: "images/algorithms.jpg" } },
                { name: "Software Architecture", book: { title: "Design Patterns", cover: "images/architecture-sw.jpg" } },
                { name: "Database Design", book: { title: "Relational Databases", cover: "images/db-design.jpg" } }
              ]
            },
            {
              name: "Year 3",
              courses: [
                { name: "Agile Development", book: { title: "Scrum & Agile", cover: "images/agile.jpg" } },
                { name: "Mobile Development", book: { title: "iOS & Android", cover: "images/mobile.jpg" } },
                { name: "Testing & QA", book: { title: "Software Testing", cover: "images/testing.jpg" } },
                { name: "DevOps", book: { title: "CI/CD Pipeline", cover: "images/devops.jpg" } }
              ]
            },
            {
              name: "Year 4",
              courses: [
                { name: "Cloud Development", book: { title: "AWS & Azure", cover: "images/cloud-dev.jpg" } },
                { name: "Microservices", book: { title: "Service Architecture", cover: "images/microservices.jpg" } },
                { name: "Security Engineering", book: { title: "Secure Coding", cover: "images/security-eng.jpg" } },
                { name: "Team Project", book: { title: "Collaborative Development", cover: "images/team.jpg" } }
              ]
            },
            {
              name: "Year 5",
              courses: [
                { name: "Enterprise Systems", book: { title: "Large-scale Software", cover: "images/enterprise.jpg" } },
                { name: "Software Management", book: { title: "Project Leadership", cover: "images/sw-mgmt.jpg" } },
                { name: "Innovation Lab", book: { title: "Startup Engineering", cover: "images/innovation.jpg" } },
                { name: "Internship", book: { title: "Industry Experience", cover: "images/internship-sw.jpg" } }
              ]
            }
          ]
        },
        {
          name: "Cybersecurity",
          years: [
            {
              name: "Year 1",
              courses: [
                { name: "Security Fundamentals", book: { title: "InfoSec Basics", cover: "images/sec-fundamentals.jpg" } },
                { name: "Network Basics", book: { title: "Networking 101", cover: "images/net-basics.jpg" } },
                { name: "Linux Systems", book: { title: "Linux Administration", cover: "images/linux.jpg" } },
                { name: "Cryptography I", book: { title: "Basic Cryptography", cover: "images/crypto1.jpg" } }
              ]
            },
            {
              name: "Year 2",
              courses: [
                { name: "Network Security", book: { title: "Secure Networks", cover: "images/net-security.jpg" } },
                { name: "Web Security", book: { title: "Web Vulnerabilities", cover: "images/web-security.jpg" } },
                { name: "Malware Analysis", book: { title: "Virus & Malware", cover: "images/malware.jpg" } },
                { name: "Forensics", book: { title: "Digital Forensics", cover: "images/forensics.jpg" } }
              ]
            },
            {
              name: "Year 3",
              courses: [
                { name: "Ethical Hacking", book: { title: "Penetration Testing", cover: "images/ethical.jpg" } },
                { name: "Cloud Security", book: { title: "Securing the Cloud", cover: "images/cloud-sec.jpg" } },
                { name: "Mobile Security", book: { title: "Mobile Threats", cover: "images/mobile-sec.jpg" } },
                { name: "Incident Response", book: { title: "Security Operations", cover: "images/incident.jpg" } }
              ]
            },
            {
              name: "Year 4",
              courses: [
                { name: "Advanced Threats", book: { title: "APT & Zero-days", cover: "images/advanced-threats.jpg" } },
                { name: "Security Architecture", book: { title: "Enterprise Security", cover: "images/sec-architecture.jpg" } },
                { name: "Compliance", book: { title: "Security Standards", cover: "images/compliance.jpg" } },
                { name: "Red Team Ops", book: { title: "Offensive Security", cover: "images/redteam.jpg" } }
              ]
            },
            {
              name: "Year 5",
              courses: [
                { name: "Security Research", book: { title: "Vulnerability Research", cover: "images/sec-research.jpg" } },
                { name: "Cyber Warfare", book: { title: "Nation-state Threats", cover: "images/cyber-warfare.jpg" } },
                { name: "Security Leadership", book: { title: "CISO Handbook", cover: "images/leadership.jpg" } },
                { name: "Capstone CTF", book: { title: "Capture The Flag", cover: "images/ctf.jpg" } }
              ]
            }
          ]
        }
      ]
    }
  ]
};

// DOM Content Loaded Event
document.addEventListener('DOMContentLoaded', function() {
  initializeApp();
});

// Initialize the application
function initializeApp() {
  // Setup mobile navigation
  setupMobileNav();
  
  // Determine current page and load appropriate content
  // Determine current page and load appropriate content
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  
  switch(currentPage) {
    case 'faculties.html':
      renderFaculties();
      break;
    case 'majors.html':
      renderMajors();
      break;
    case 'years.html':
      renderYears();
      break;
    case 'courses.html':
      renderCourses();
      break;
    case 'book.html':
      renderBook();
      break;
  }
}

// Mobile Navigation Toggle
function setupMobileNav() {
  const navToggle = document.querySelector('.nav-toggle');
  const navMenu = document.querySelector('.nav-menu');
  
  if (navToggle && navMenu) {
    navToggle.addEventListener('click', function() {
      navMenu.classList.toggle('active');
      const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', !isExpanded);
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', function(event) {
      if (!event.target.closest('.navbar')) {
        navMenu.classList.remove('active');
        navToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }
}

// Render Faculties Page
function renderFaculties() {
  const grid = document.getElementById('faculties-grid');
  if (!grid) return;
  
  grid.innerHTML = '';
  
  universityData.faculties.forEach((faculty, index) => {
    const card = createCard({
      title: faculty.name,
      image: faculty.image,
      description: `Explore programs in ${faculty.name}`,
      onclick: () => selectFaculty(index)
    });
    grid.appendChild(card);
  });
}

// Render Majors Page
function renderMajors() {
  const facultyIndex = localStorage.getItem('selectedFaculty');
  if (facultyIndex === null) {
    window.location.href = 'faculties.html';
    return;
  }
  
  const faculty = universityData.faculties[facultyIndex];
  const grid = document.getElementById('majors-grid');
  const pageTitle = document.getElementById('page-title');
  const pageSubtitle = document.getElementById('page-subtitle');
  
  if (!grid || !faculty) return;
  
  // Update page header
  if (pageTitle) pageTitle.textContent = faculty.name;
  if (pageSubtitle) pageSubtitle.textContent = 'Select your major to explore the curriculum';
  
  // Update breadcrumb
  updateBreadcrumb([
    { text: 'Home', link: 'index.html' },
    { text: 'Faculties', link: 'faculties.html' },
    { text: faculty.name, link: null }
  ]);
  
  // Render majors
  grid.innerHTML = '';
  faculty.majors.forEach((major, index) => {
    const card = createCard({
      title: major.name,
      image: `images/major-${index}.jpg`,
      description: `Study ${major.name} with our comprehensive program`,
      onclick: () => selectMajor(facultyIndex, index)
    });
    grid.appendChild(card);
  });
}

// Render Years Page
function renderYears() {
  const facultyIndex = localStorage.getItem('selectedFaculty');
  const majorIndex = localStorage.getItem('selectedMajor');
  
  if (facultyIndex === null || majorIndex === null) {
    window.location.href = 'faculties.html';
    return;
  }
  
  const faculty = universityData.faculties[facultyIndex];
  const major = faculty.majors[majorIndex];
  const grid = document.getElementById('years-grid');
  const pageTitle = document.getElementById('page-title');
  const pageSubtitle = document.getElementById('page-subtitle');
  
  if (!grid || !major) return;
  
  // Update page header
  if (pageTitle) pageTitle.textContent = major.name;
  if (pageSubtitle) pageSubtitle.textContent = 'Select your academic year to view courses';
  
  // Update breadcrumb
  updateBreadcrumb([
    { text: 'Home', link: 'index.html' },
    { text: 'Faculties', link: 'faculties.html' },
    { text: faculty.name, link: 'majors.html' },
    { text: major.name, link: null }
  ]);
  
  // Render years
  grid.innerHTML = '';
  major.years.forEach((year, index) => {
    const yearCard = document.createElement('div');
    yearCard.className = 'year-card';
    yearCard.innerHTML = `
      <div class="year-number">${index + 1}</div>
      <div class="year-name">${year.name}</div>
    `;
    yearCard.onclick = () => selectYear(facultyIndex, majorIndex, index);
    grid.appendChild(yearCard);
  });
}

// Render Courses Page
function renderCourses() {
  const facultyIndex = localStorage.getItem('selectedFaculty');
  const majorIndex = localStorage.getItem('selectedMajor');
  const yearIndex = localStorage.getItem('selectedYear');
  
  if (facultyIndex === null || majorIndex === null || yearIndex === null) {
    window.location.href = 'faculties.html';
    return;
  }
  
  const faculty = universityData.faculties[facultyIndex];
  const major = faculty.majors[majorIndex];
  const year = major.years[yearIndex];
  const grid = document.getElementById('courses-grid');
  const pageTitle = document.getElementById('page-title');
  const pageSubtitle = document.getElementById('page-subtitle');
  
  if (!grid || !year) return;
  
  // Update page header
  if (pageTitle) pageTitle.textContent = year.name + ' Courses';
  if (pageSubtitle) pageSubtitle.textContent = 'Select a course to view textbook details';
  
  // Update breadcrumb
  updateBreadcrumb([
    { text: 'Home', link: 'index.html' },
    { text: 'Faculties', link: 'faculties.html' },
    { text: faculty.name, link: 'majors.html' },
    { text: major.name, link: 'years.html' },
    { text: year.name, link: null }
  ]);
  
  // Render courses
  grid.innerHTML = '';
  year.courses.forEach((course, index) => {
    const card = createCard({
      title: course.name,
      image: course.book.cover,
      description: `Textbook: ${course.book.title}`,
      onclick: () => selectCourse(facultyIndex, majorIndex, yearIndex, index)
    });
    grid.appendChild(card);
  });
}

// Render Book Page
function renderBook() {
  const facultyIndex = localStorage.getItem('selectedFaculty');
  const majorIndex = localStorage.getItem('selectedMajor');
  const yearIndex = localStorage.getItem('selectedYear');
  const courseIndex = localStorage.getItem('selectedCourse');
  
  if (facultyIndex === null || majorIndex === null || yearIndex === null || courseIndex === null) {
    window.location.href = 'faculties.html';
    return;
  }
  
  const faculty = universityData.faculties[facultyIndex];
  const major = faculty.majors[majorIndex];
  const year = major.years[yearIndex];
  const course = year.courses[courseIndex];
  
  if (!course) return;
  
  // Update breadcrumb
  updateBreadcrumb([
    { text: 'Home', link: 'index.html' },
    { text: 'Faculties', link: 'faculties.html' },
    { text: faculty.name, link: 'majors.html' },
    { text: major.name, link: 'years.html' },
    { text: year.name, link: 'courses.html' },
    { text: course.name, link: null }
  ]);
  
  // Update book details
  const bookTitle = document.getElementById('book-title');
  const bookCover = document.getElementById('book-cover-image');
  const courseName = document.getElementById('course-name');
  const yearName = document.getElementById('year-name');
  const majorName = document.getElementById('major-name');
  const facultyName = document.getElementById('faculty-name');
  
  if (bookTitle) bookTitle.textContent = course.book.title;
  if (bookCover) {
    bookCover.src = course.book.cover;
    bookCover.alt = `Cover of ${course.book.title}`;
  }
  if (courseName) courseName.textContent = course.name;
  if (yearName) yearName.textContent = year.name;
  if (majorName) majorName.textContent = major.name;
  if (facultyName) facultyName.textContent = faculty.name;
}

// Create Card Element
function createCard(options) {
  const card = document.createElement('div');
  card.className = 'card';
  card.onclick = options.onclick;
  
  // Use placeholder image if image doesn't exist
  const imageSrc = options.image || 'images/placeholder.jpg';
  
  card.innerHTML = `
    <img src="${imageSrc}" alt="${options.title}" class="card-image" onerror="this.src='images/placeholder.jpg'">
    <div class="card-content">
      <h3 class="card-title">${options.title}</h3>
      <p class="card-description">${options.description}</p>
    </div>
  `;
  
  return card;
}

// Update Breadcrumb
function updateBreadcrumb(items) {
  const breadcrumbList = document.getElementById('breadcrumb-list');
  if (!breadcrumbList) return;
  
  breadcrumbList.innerHTML = '';
  
  items.forEach((item, index) => {
    const li = document.createElement('li');
    
    if (item.link) {
      const a = document.createElement('a');
      a.href = item.link;
      a.textContent = item.text;
      li.appendChild(a);
    } else {
      li.textContent = item.text;
      li.className = 'current';
    }
    
    breadcrumbList.appendChild(li);
  });
}

// Selection Functions
function selectFaculty(index) {
  localStorage.setItem('selectedFaculty', index);
  localStorage.removeItem('selectedMajor');
  localStorage.removeItem('selectedYear');
  localStorage.removeItem('selectedCourse');
  window.location.href = 'majors.html';
}

function selectMajor(facultyIndex, majorIndex) {
  localStorage.setItem('selectedFaculty', facultyIndex);
  localStorage.setItem('selectedMajor', majorIndex);
  localStorage.removeItem('selectedYear');
  localStorage.removeItem('selectedCourse');
  window.location.href = 'years.html';
}

function selectYear(facultyIndex, majorIndex, yearIndex) {
  localStorage.setItem('selectedFaculty', facultyIndex);
  localStorage.setItem('selectedMajor', majorIndex);
  localStorage.setItem('selectedYear', yearIndex);
  localStorage.removeItem('selectedCourse');
  window.location.href = 'courses.html';
}

function selectCourse(facultyIndex, majorIndex, yearIndex, courseIndex) {
  localStorage.setItem('selectedFaculty', facultyIndex);
  localStorage.setItem('selectedMajor', majorIndex);
  localStorage.setItem('selectedYear', yearIndex);
  localStorage.setItem('selectedCourse', courseIndex);
  window.location.href = 'book.html';
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});