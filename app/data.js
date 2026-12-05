import capstoneImage from '../assets/home-capstone.png';
import portrait from '../assets/robotics-team.png';
import resume from '../assets/Karthigan-Uthayan-Resume.pdf';
import sickkidsIcon from '../assets/brands/sickkids.png';
import shopifyIcon from '../assets/brands/shopify.svg';
import siemensIcon from '../assets/brands/siemens.png';
import titaniumIcon from '../assets/brands/titanium.jpg';
import assetfloIcon from '../assets/brands/assetflo.png';
import roboSoccerIcon from '../assets/uwrobosoccer-bef17f25.png';
import wataiIcon from '../assets/watai-60060075.jpg';
import wargIcon from '../assets/brands/warg.png';
import orbitalIcon from '../assets/brands/uw-orbital.png';
import projectImage0 from '../assets/g1-pick-and-place.jpg';
import projectImage1 from '../assets/soccer_env-6ccbb14e.png';
import projectImage2 from '../assets/roomMapExample-3a5162a2.png';
import projectImage3 from '../assets/arm-d7432597.png';
import projectImage4 from '../assets/bobabot-e6dbc148.jpg';
import projectImage5 from '../assets/echolens.svg';
import projectImage6 from '../assets/toyota-c1ef8641.png';
import projectImage7 from '../assets/surgery-ebade466.jpg';
import projectImage8 from '../assets/pathfind-69427cec.jpg';
import projectImage9 from '../assets/handgame-db7ca98d.png';
import projectImage10 from '../assets/stock-a1f9a7a9.jpg';
import projectImage11 from '../assets/sortingalgo-6ac52a8d.jpg';

export { capstoneImage, portrait, resume };
export const professionalExperiences = [
  {
    "company": "The Hospital for Sick Children (SickKids)",
    "icon": sickkidsIcon,
    "title": "Humanoid Robotics AI Research Intern",
    "date": "May 2026 - Sep 2026",
    "description": "Developed perception and manipulation systems for a G1 humanoid, connecting depth sensing, object pose estimation, and learned grasping policies.",
    "link": "https://www.sickkids.ca/"
  },
  {
    "company": "Shopify",
    "icon": shopifyIcon,
    "title": "Applied Machine Learning Engineering Intern",
    "date": "Jan 2026 - Apr 2026",
    "description": "Built tools for Sidekick to generate, navigate, and evaluate apps, with a focus on reliable AI behavior.",
    "link": "https://www.shopify.com/"
  },
  {
    "company": "CliniScripts",
    "initials": "CS",
    "title": "Software/AI Developer Intern",
    "date": "May 2025 - Aug 2025",
    "description": "Built multimodal inference and recommendation pipelines for multilingual clinical notes and decision support.",
    "link": null
  },
  {
    "company": "Siemens-Enlighted",
    "icon": siemensIcon,
    "title": "Software/Machine Learning Developer",
    "date": "Sep 2024 - Dec 2024",
    "description": "Developed motion and occupancy prediction models for sensor-driven building automation and energy efficiency.",
    "link": null
  },
  {
    "company": "titanium.agency",
    "icon": titaniumIcon,
    "title": "Software Engineering Intern",
    "date": "Jan 2024 - Apr 2024",
    "description": "Built ETL pipelines and frontend tools to keep data synchronized across workflows.",
    "link": null
  },
  {
    "company": "AssetFlo Inc",
    "icon": assetfloIcon,
    "title": "Software Engineering Intern",
    "date": "May 2023 - Aug 2023",
    "description": "Built firmware, software, and machine-learning components for connected IoT devices.",
    "link": null
  }
];
export const designTeams = [
  {
    "company": "UW RoboSoccer",
    "icon": roboSoccerIcon,
    "title": "Co-Founder and AI/ML Lead",
    "date": "Sep 2024 - Aug 2025",
    "description": "Co-founded a team developing autonomous bipedal soccer robots with reinforcement learning and control algorithms.",
    "link": null
  },
  {
    "company": "WAT.ai",
    "icon": wataiIcon,
    "title": "Machine Learning Developer",
    "date": "Sep 2023 - Jan 2024",
    "description": "Developed a trading agent combining reinforcement learning, time-series prediction, and sentiment models.",
    "link": null
  },
  {
    "company": "WARG (Waterloo Aerial Robotics Group)",
    "icon": wargIcon,
    "title": "Autonomy Airside Software Developer",
    "date": "Jan 2023 - Jan 2024",
    "description": "Developed profiling tools and researched 3D vision and LiDAR for drone localization and landing detection.",
    "link": null
  },
  {
    "company": "UW Orbital",
    "icon": orbitalIcon,
    "title": "Attitude Determination & Control Systems",
    "date": "Sep 2022 - Jan 2023",
    "description": "Designed and built a magnetorquer for satellite attitude control.",
    "link": null
  }
];
export const projects = [
  {
    "name": "G1 humanoid manipulation",
    "description": "Integrated depth sensing, pose estimation, and GR00T policies for surgical-tool grasping at SickKids. Reached 88% grasp success in simulation.",
    "tags": [
      "Perception",
      "GR00T",
      "Manipulation"
    ],
    "image": projectImage0,
    "link": null
  },
  {
    "name": "Robot soccer simulation",
    "description": "Designed a robot-soccer learning environment with JAX and MuJoCo to explore policies for autonomous play.",
    "tags": [
      "MuJoCo",
      "JAX",
      "Reinforcement learning"
    ],
    "image": projectImage1,
    "link": "https://github.com/UW-RoboSoccer/soccer_env"
  },
  {
    "name": "LiDAR feature extraction",
    "description": "Simulated room mapping with a mobile robot, using seed growing to extract line features from LiDAR scans.",
    "tags": [
      "LiDAR",
      "Python",
      "Mapping"
    ],
    "image": projectImage2,
    "link": "https://github.com/KarthiU/LidarFeatureExtraction"
  },
  {
    "name": "Robot arm torque optimizer",
    "description": "Optimized a three-degree-of-freedom arm under specified constraints using NumPy, SciPy, and Matplotlib.",
    "tags": [
      "Kinematics",
      "Optimization",
      "Python"
    ],
    "image": projectImage3,
    "link": "https://github.com/KarthiU/MinTorqueScript"
  },
  {
    "name": "BobaBot",
    "description": "A drink-delivery robot programmed in C, with gyroscope-based PID control and an integrated payment system.",
    "tags": [
      "Embedded C",
      "PID control",
      "Robotics"
    ],
    "image": projectImage4,
    "link": "https://github.com/KarthiU/BobaBot"
  },
  {
    "name": "EchoLens",
    "description": "Assistive smart glasses that turn signs and bus numbers into speech using real-time text recognition.",
    "tags": [
      "Computer vision",
      "OCR",
      "Raspberry Pi"
    ],
    "image": projectImage5,
    "link": "https://github.com/KarthiU/EchoLens"
  },
  {
    "name": "Toyota vision challenge",
    "description": "Built a computer-vision detection system for engine manufacturing and validation in Toyota’s team innovation challenge.",
    "tags": [
      "Computer vision",
      "Python"
    ],
    "image": projectImage6,
    "link": "https://github.com/Ethan118/toyota-software-challenge"
  },
  {
    "name": "Surgery challenge robot",
    "description": "Built a pick-and-place robot in a two-day challenge with limited hardware, earning the maximum performance score.",
    "tags": [
      "Manipulation",
      "Prototyping"
    ],
    "image": projectImage7,
    "link": null
  },
  {
    "name": "Pathfinding visualizer",
    "description": "An interactive view of Dijkstra’s algorithm, exploring how graph search finds a shortest path.",
    "tags": [
      "Path planning",
      "React"
    ],
    "image": projectImage8,
    "link": "https://github.com/KarthiU/PathfindingVisualizer"
  },
  {
    "name": "Hand-tracking reaction game",
    "description": "Used hand detection to measure reaction time and collect data for statistical analysis.",
    "tags": [
      "Computer vision",
      "Python"
    ],
    "image": projectImage9,
    "link": "https://github.com/KarthiU/ReactionGame"
  },
  {
    "name": "Learning-based trading",
    "description": "Combined time-series prediction, sentiment analysis, and reinforcement learning in a trading agent.",
    "tags": [
      "Reinforcement learning",
      "LSTM"
    ],
    "image": projectImage10,
    "link": "https://github.com/WAT-ai/stock-forecasting-trading"
  },
  {
    "name": "Sorting visualizer",
    "description": "An interactive Python tool for comparing heap, quick, bubble, and insertion sort.",
    "tags": [
      "Python",
      "Algorithms"
    ],
    "image": projectImage11,
    "link": "https://github.com/KarthiU/SortingVisualizer"
  }
];
