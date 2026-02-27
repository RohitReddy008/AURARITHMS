import { useState, useEffect, useRef } from "react";

// ─── SEED DATA ────────────────────────────────────────────────────────────────

const CLUBS = [
  { id: 1, name: "nhce_official", emoji: "🏫", desc: "Official NHCE announcements and updates.", members: 4200, color: "#1e40af" },
  { id: 2, name: "Rotaract NHCE", emoji: "🔄", desc: "Service above self — community service & leadership.", members: 312, color: "#7c3aed" },
  { id: 3, name: "Dance Club", emoji: "💃", desc: "Classical, contemporary & fusion dance performances.", members: 189, color: "#db2777" },
  { id: 4, name: "Music Club", emoji: "🎵", desc: "Vocals, instruments & music production.", members: 234, color: "#d97706" },
  { id: 5, name: "Art Club", emoji: "🎨", desc: "Painting, sketching, digital art & installations.", members: 156, color: "#059669" },
  { id: 6, name: "Literary Club", emoji: "📚", desc: "Debates, creative writing & storytelling.", members: 143, color: "#0891b2" },
  { id: 7, name: "TEDx Club", emoji: "🎤", desc: "Ideas worth spreading — talks & workshops.", members: 278, color: "#dc2626" },
  { id: 8, name: "NSS Club", emoji: "🤝", desc: "National Service Scheme — social responsibility.", members: 398, color: "#16a34a" },
  { id: 9, name: "Socio-Political Club", emoji: "🗳️", desc: "Debates, MUNs & policy discussions.", members: 121, color: "#4f46e5" },
  { id: 10, name: "Fitness Club", emoji: "💪", desc: "Gym, yoga, running & wellness programs.", members: 267, color: "#ea580c" },
  { id: 11, name: "Media Club", emoji: "📸", desc: "Photography, videography & journalism.", members: 198, color: "#7c3aed" },
  { id: 12, name: "Fashion Club", emoji: "👗", desc: "Style, design & fashion shows.", members: 134, color: "#be185d" },
  { id: 13, name: "Leo Club", emoji: "🦁", desc: "Youth leadership & community development.", members: 167, color: "#ca8a04" },
  { id: 14, name: "Green Warriors", emoji: "🌿", desc: "Sustainability, eco-drives & environment.", members: 212, color: "#15803d" },
  { id: 15, name: "Drama Club", emoji: "🎭", desc: "Theater, plays & improv performances.", members: 145, color: "#9333ea" },
  { id: 16, name: "Alumni Club", emoji: "🎓", desc: "Connecting NHCE alumni with current students.", members: 890, color: "#1d4ed8" },
  { id: 17, name: "Sports Club", emoji: "⚽", desc: "Inter-college & intra-college sports events.", members: 456, color: "#b91c1c" },
];

const STUDENTS = [
  { id: 1, name: "Aarav Mehta", dept: "CSE", year: 3, skills: ["React", "Node.js", "MongoDB"], interests: ["Hackathons", "Open Source"], bio: "Building a smart attendance app. Looking for a UI designer.", karma: 87, github: "github.com/aarav", linkedin: "linkedin.com/in/aarav", match: 92, avatar: "AM", color: "#3b82f6" },
  { id: 2, name: "Priya Sharma", dept: "AI/ML", year: 2, skills: ["Python", "TensorFlow", "Data Analysis"], interests: ["ML Research", "Kaggle"], bio: "Training emotion detection models. Looking for backend dev.", karma: 74, github: "github.com/priya", linkedin: "linkedin.com/in/priya", match: 85, avatar: "PS", color: "#8b5cf6" },
  { id: 3, name: "Rohan Verma", dept: "Data Science", year: 4, skills: ["Power BI", "SQL", "Tableau"], interests: ["Finance", "Sports Analytics"], bio: "Senior DS student. Looking for a startup co-founder.", karma: 91, github: "github.com/rohan", linkedin: "linkedin.com/in/rohan", match: 78, avatar: "RV", color: "#10b981" },
  { id: 4, name: "Sneha Patel", dept: "CSE", year: 1, skills: ["HTML", "CSS", "Figma"], interests: ["UI/UX", "Design"], bio: "Design enthusiast. Building my portfolio.", karma: 55, github: "github.com/sneha", linkedin: "linkedin.com/in/sneha", match: 70, avatar: "SP", color: "#f59e0b" },
  { id: 5, name: "Kiran Nair", dept: "Applied Science", year: 3, skills: ["Java", "Spring Boot", "AWS"], interests: ["Cloud", "DevOps"], bio: "Cloud nerd. Looking for ML engineers to collaborate.", karma: 83, github: "github.com/kiran", linkedin: "linkedin.com/in/kiran", match: 88, avatar: "KN", color: "#ef4444" },
  { id: 6, name: "Ananya Krishnan", dept: "AI/ML", year: 3, skills: ["PyTorch", "Computer Vision", "Flask"], interests: ["Healthcare AI", "Research"], bio: "Working on diabetic retinopathy detection.", karma: 96, github: "github.com/ananya", linkedin: "linkedin.com/in/ananya", match: 95, avatar: "AK", color: "#06b6d4" },
  { id: 7, name: "Dev Joshi", dept: "CSE", year: 2, skills: ["Flutter", "Dart", "Firebase"], interests: ["Mobile Apps", "Gaming"], bio: "Flutter dev. Building a campus food delivery app.", karma: 67, github: "github.com/dev", linkedin: "linkedin.com/in/dev", match: 72, avatar: "DJ", color: "#84cc16" },
  { id: 8, name: "Meera Iyer", dept: "Data Science", year: 4, skills: ["R", "Python", "NLP"], interests: ["Linguistics", "AI Ethics"], bio: "Final year DS. Looking for placement prep group.", karma: 88, github: "github.com/meera", linkedin: "linkedin.com/in/meera", match: 81, avatar: "MI", color: "#f97316" },
  { id: 9, name: "Arjun Reddy", dept: "CSE", year: 3, skills: ["Rust", "C++", "Systems"], interests: ["Competitive Programming", "OS"], bio: "CP enthusiast. 5★ on CodeChef.", karma: 79, github: "github.com/arjun", linkedin: "linkedin.com/in/arjun", match: 76, avatar: "AR", color: "#6366f1" },
  { id: 10, name: "Tanvi Desai", dept: "Applied Science", year: 2, skills: ["IoT", "Arduino", "Embedded C"], interests: ["Smart Cities", "Robotics"], bio: "IoT hobbyist. Building smart irrigation system.", karma: 61, github: "github.com/tanvi", linkedin: "linkedin.com/in/tanvi", match: 68, avatar: "TD", color: "#ec4899" },
  { id: 11, name: "Vikram Singh", dept: "CSE", year: 4, skills: ["React Native", "GraphQL", "TypeScript"], interests: ["Startups", "Product Management"], bio: "Final year. Placed at Swiggy. Love building products.", karma: 94, github: "github.com/vikram", linkedin: "linkedin.com/in/vikram", match: 90, avatar: "VS", color: "#14b8a6" },
  { id: 12, name: "Lakshmi Rao", dept: "AI/ML", year: 1, skills: ["Python", "Pandas", "Scikit-learn"], interests: ["Data Viz", "Finance"], bio: "First year ML student. Looking for study groups.", karma: 45, github: "github.com/lakshmi", linkedin: "linkedin.com/in/lakshmi", match: 65, avatar: "LR", color: "#a855f7" },
];

const PROJECTS = [
  { id: 1, title: "Smart Attendance via Face Recognition", team: [1, 6, 7], stack: ["Python", "OpenCV", "Flask", "React"], status: "Ongoing", desc: "AI-powered attendance system for NHCE classrooms." },
  { id: 2, title: "Campus Food Delivery App", team: [7, 4, 5], stack: ["Flutter", "Firebase", "Node.js"], status: "Ongoing", desc: "Hyperlocal food ordering within NHCE campus." },
  { id: 3, title: "Diabetic Retinopathy Detector", team: [6, 2, 8], stack: ["PyTorch", "FastAPI", "React"], status: "Ongoing", desc: "ML model to detect DR from retinal scans with 94% accuracy." },
  { id: 4, title: "Sports Analytics Dashboard", team: [3, 9], stack: ["Power BI", "Python", "SQL"], status: "Completed", desc: "Analytics platform for NHCE sports team performance." },
  { id: 5, title: "Smart Irrigation IoT System", team: [10, 14], stack: ["Arduino", "MQTT", "Node.js"], status: "Ongoing", desc: "Automated irrigation using soil moisture sensors." },
];

const FEED_POSTS = [
  { id: 1, club: "TEDx Club", clubId: 7, emoji: "🎤", time: "2h ago", content: "🔴 Registration OPEN for TEDx NHCE 2025! Theme: 'Reimagine Tomorrow'. Speakers from Google, ISRO & IIT. Limited seats — grab yours now! 🔗 Link in bio.", likes: 234, comments: 45, image: null },
  { id: 2, club: "nhce_official", clubId: 1, emoji: "🏫", time: "4h ago", content: "📢 IMPORTANT: Mid-semester exams schedule released. CSE & AI/ML: March 15–22. Applied Science & Data Science: March 18–25. Check the college portal for detailed timetable.", likes: 567, comments: 89, image: null },
  { id: 3, club: "Dance Club", clubId: 3, emoji: "💃", time: "6h ago", content: "🎭 Horizon Fest 2025 Dance Auditions are HERE! Looking for solo, duet & group performers. Styles: Classical, Western, Fusion. Venue: Main Auditorium, Block A. Date: Feb 28, 3–6 PM. Come show us your moves! 💃🕺", likes: 189, comments: 67 },
  { id: 4, club: "NSS Club", clubId: 8, emoji: "🤝", time: "8h ago", content: "🌟 Blood Donation Camp success! 📍 NHCE Campus, Block C Foyer. 147 units collected. Huge thanks to all donors and volunteers. You literally saved lives today. 🩸❤️", likes: 445, comments: 23 },
  { id: 5, club: "Green Warriors", clubId: 14, emoji: "🌿", time: "1d ago", content: "🌱 Tree Plantation Drive this Sunday! Meet at the main gate at 7 AM. We're planting 200 saplings around the campus boundary. Bring gloves if you have them. Breakfast provided! 🌳", likes: 312, comments: 54 },
  { id: 6, club: "nhce_official", clubId: 1, emoji: "🏫", time: "1d ago", content: "🏆 Our students shine at IIT Bombay's Techfest! Team NHCE secured 2nd place in the Robotics competition. Congratulations to Tanvi Desai and team! 🤖🎉", likes: 876, comments: 134 },
  { id: 7, club: "Fitness Club", clubId: 10, emoji: "💪", time: "2d ago", content: "🏃 7 AM Morning Run Club starts Monday! Route: NHCE main gate → Bellandur lake → back. ~5km. All fitness levels welcome. Let's crush those fitness goals together! 🌅", likes: 198, comments: 41 },
];

const COMMUNITIES = [
  { id: 1, name: "CSE", icon: "💻", members: 1240, desc: "Everything Computer Science — code, projects, placements." },
  { id: 2, name: "AI/ML", icon: "🤖", members: 890, desc: "Machine learning, deep learning, and AI research discussions." },
  { id: 3, name: "Data Science", icon: "📊", members: 567, desc: "Data analysis, visualization, and data engineering." },
  { id: 4, name: "Applied Science", icon: "⚗️", members: 432, desc: "Physics, Chemistry, Maths — the foundation of engineering." },
  { id: 5, name: "Sports", icon: "⚽", members: 789, desc: "Sports updates, match discussions, and fitness tips." },
  { id: 6, name: "Extracurricular", icon: "🎭", members: 654, desc: "Clubs, fests, events — life beyond academics." },
  { id: 7, name: "Hostelites", icon: "🏠", members: 534, desc: "Hostel life, mess reviews, roommate finds & late night chai." },
  { id: 8, name: "Startup Hub", icon: "🚀", members: 234, desc: "Student-created community for builders and entrepreneurs.", studentCreated: true, creator: "Vikram Singh" },
  { id: 9, name: "Book Club NHCE", icon: "📖", members: 167, desc: "Monthly reads, reviews and literary discussions.", studentCreated: true, creator: "Meera Iyer" },
  { id: 10, name: "Gamers of NHCE", icon: "🎮", members: 312, desc: "Gaming tournaments, game reviews and LAN party planning.", studentCreated: true, creator: "Dev Joshi" },
];

const COMMUNITY_POSTS = [
  { id: 1, community: 1, author: "Arjun Reddy", avatar: "AR", color: "#6366f1", flair: "Discussion", title: "Best resources for DSA prep for placements?", body: "Final year here. Campus placements start in August. What are the best resources you guys recommend? Currently doing Striver's SDE sheet.", upvotes: 87, comments: 34, time: "3h ago" },
  { id: 2, community: 2, author: "Priya Sharma", avatar: "PS", color: "#8b5cf6", flair: "Project", title: "Looking for teammates for Smart India Hackathon 2025", body: "Our team needs: 1 backend dev, 1 IoT engineer. We're working on an AI-based crop disease detection system. Problem statement from Agriculture Ministry.", upvotes: 52, comments: 19, time: "5h ago" },
  { id: 3, community: 7, author: "Anonymous NHCEian", avatar: "??", color: "#64748b", flair: "Discussion", title: "Mess food review thread — weekly edition 🍛", body: "This week: Monday dal was actually decent. Tuesday disaster. Wednesday biryani — surprisingly good. Thursday... let's not talk about Thursday. Rate your hostel mess below!", upvotes: 234, comments: 89, time: "1d ago" },
  { id: 4, community: 1, author: "Vikram Singh", avatar: "VS", color: "#14b8a6", flair: "Announcement", title: "Google Summer of Code 2025 — Contribute your project ideas!", body: "GSoC applications open Feb 20. NHCE has had 3 students selected in the past. I'll be hosting a workshop this Saturday 2 PM, Block B Seminar Hall. Free registration.", upvotes: 143, comments: 28, time: "2d ago" },
  { id: 5, community: 5, author: "Rohan Verma", avatar: "RV", color: "#10b981", flair: "Discussion", title: "NHCE vs PESIT cricket match this Sunday!", body: "Inter-college cricket at our home ground. NHCE XI vs PESIT. 9 AM start. Come support the boys! Refreshments available. Let's fill up the stands! 🏏", upvotes: 178, comments: 45, time: "2d ago" },
  { id: 6, community: 8, author: "Vikram Singh", avatar: "VS", color: "#14b8a6", flair: "Project", title: "Startup Pitch Night — March 10 at NHCE", body: "We're organizing the first ever NHCE Startup Pitch Night. 5 teams, 5 minutes each, angel investor panel. Apply by March 5. DM me for the application form.", upvotes: 96, comments: 31, time: "3d ago" },
  { id: 7, community: 3, author: "Meera Iyer", avatar: "MI", color: "#f97316", flair: "Help", title: "Feature selection methods for tabular data — confused", body: "Working on my final year project. Dataset has 200+ features. Should I use RFE, SHAP values, or just correlation matrix + domain knowledge? Any Data Science seniors here?", upvotes: 41, comments: 22, time: "4d ago" },
];

const EVENTS = [
  { id: 1, title: "Mid-Semester Exams — CSE/AI", date: "2025-03-15", category: "Academic", color: "#3b82f6", rsvp: false },
  { id: 2, title: "TEDx NHCE 2025", date: "2025-03-08", category: "Extracurricular", color: "#8b5cf6", rsvp: true },
  { id: 3, title: "Dance Club Auditions", date: "2025-02-28", category: "Club", color: "#ec4899", rsvp: false },
  { id: 4, title: "Blood Donation Camp", date: "2025-03-01", category: "Extracurricular", color: "#ef4444", rsvp: false },
  { id: 5, title: "NHCE vs PESIT Cricket", date: "2025-03-02", category: "Sports", color: "#10b981", rsvp: true },
  { id: 6, title: "GSoC Workshop — Vikram", date: "2025-03-01", category: "Academic", color: "#3b82f6", rsvp: true },
  { id: 7, title: "Horizon Fest 2025", date: "2025-03-20", category: "Extracurricular", color: "#8b5cf6", rsvp: true },
  { id: 8, title: "Tree Plantation Drive", date: "2025-03-09", category: "Club", color: "#16a34a", rsvp: false },
  { id: 9, title: "Hostel Cultural Night", date: "2025-03-12", category: "Hostel", color: "#f59e0b", rsvp: false },
  { id: 10, title: "Placement Drive — Infosys", date: "2025-03-18", category: "Academic", color: "#0891b2", rsvp: false },
];

const ANNOUNCEMENTS = [
  { id: 1, title: "Dance Club Auditions — Horizon Fest 2025", postedBy: "Dance Club", category: "Clubs", date: "Feb 25, 2025", badge: "Auditions", desc: "Solo, duet & group performers needed. Styles: Classical, Western, Fusion. Venue: Main Auditorium. Date: Feb 28, 3–6 PM.", bookmarked: false },
  { id: 2, title: "TEDx NHCE — Speaker Applications Open", postedBy: "TEDx Club", category: "Clubs", date: "Feb 24, 2025", badge: "Event", desc: "Do you have an idea worth spreading? Apply to speak at TEDx NHCE 2025. Theme: 'Reimagine Tomorrow'. Deadline: March 1.", bookmarked: false },
  { id: 3, title: "Music Club Elections 2025", postedBy: "Music Club", category: "Clubs", date: "Feb 23, 2025", badge: "Elections", desc: "Nominations open for President, Vice President, Event Head. All club members eligible. Voting: March 5.", bookmarked: false },
  { id: 4, title: "Placement Drive — Infosys Technologies", postedBy: "NHCE Admin", category: "Placements", date: "Feb 22, 2025", badge: "Placement", desc: "Infosys Technologies visiting campus March 18. Eligible: Final year CSE, ISE, ECE. Min CGPA: 7.0. Register on the placement portal.", bookmarked: false },
  { id: 5, title: "Horizon Fest 2025 — Official Dates Announced", postedBy: "NHCE Admin", category: "Academic", date: "Feb 20, 2025", badge: "Fest", desc: "NHCE's flagship cultural fest Horizon Fest returns March 20–22, 2025. 50+ events, celebrity night, pro shows. Registration open!", bookmarked: false },
  { id: 6, title: "NSS Club New Batch Recruitment", postedBy: "NSS Club", category: "Clubs", date: "Feb 19, 2025", badge: "Recruitment", desc: "NSS is recruiting volunteers for 2025–26 batch. Join us for blood drives, plantation drives & old age home visits. Apply by March 3.", bookmarked: false },
  { id: 7, title: "Semester Exam Fee Payment Deadline", postedBy: "NHCE Admin", category: "Academic", date: "Feb 18, 2025", badge: "Academic", desc: "Last date for VTU exam fee payment: March 1, 2025. Fine of ₹500/day after the deadline. Pay through the college ERP portal.", bookmarked: false },
  { id: 8, title: "Guest Lecture — Dr. Vikram Srivastava, ISRO", postedBy: "NHCE Admin", category: "Academic", date: "Feb 17, 2025", badge: "Lecture", desc: "Guest lecture on 'India's Space Vision 2030' by Dr. Vikram Srivastava, ISRO Chief Scientist. March 6, 10 AM, Seminar Hall Block A. Open to all.", bookmarked: false },
];

const SPORTS_SLOTS = [
  { id: 1, sport: "Basketball", venue: "Basketball Court", emoji: "🏀", date: "Mar 1, Sat", time: "5:00 PM", duration: "1 hr", needed: 5, joined: 3, bookedBy: "Arjun Reddy", status: "Filling Fast" },
  { id: 2, sport: "Cricket", venue: "Cricket Ground", emoji: "🏏", date: "Mar 2, Sun", time: "9:00 AM", duration: "3 hrs", needed: 11, joined: 8, bookedBy: "Rohan Verma", status: "Filling Fast" },
  { id: 3, sport: "Badminton", venue: "Indoor Badminton Court", emoji: "🏸", date: "Mar 1, Sat", time: "7:00 AM", duration: "1 hr", needed: 2, joined: 2, bookedBy: "Sneha Patel", status: "Full" },
  { id: 4, sport: "Football", venue: "Football Field", emoji: "⚽", date: "Mar 3, Mon", time: "6:00 PM", duration: "1.5 hrs", needed: 10, joined: 2, bookedBy: "Kiran Nair", status: "Available" },
  { id: 5, sport: "Table Tennis", venue: "TT Room, Block C", emoji: "🏓", date: "Mar 3, Mon", time: "4:00 PM", duration: "1 hr", needed: 2, joined: 1, bookedBy: "Dev Joshi", status: "Available" },
  { id: 6, sport: "Chess", venue: "Chess Room, Block D", emoji: "♟️", date: "Mar 4, Tue", time: "3:00 PM", duration: "2 hrs", needed: 4, joined: 4, bookedBy: "Meera Iyer", status: "Full" },
];

const HACKATHONS = [
  { id: 1, name: "Smart India Hackathon 2025", theme: "AgriTech / Healthcare AI", deadline: "March 10", teamSize: "4-6", status: "Registrations Open" },
  { id: 2, name: "Google Solution Challenge", theme: "UN Sustainable Development Goals", deadline: "March 15", teamSize: "3-4", status: "Ongoing" },
  { id: 3, name: "Hack NHCE — Internal Fest", theme: "Open Innovation", deadline: "Feb 28", teamSize: "2-4", status: "Last Call" },
];

// ─── HELPERS ──────────────────────────────────────────────────────────────────

const Avatar = ({ initials, color, size = 40, className = "" }) => (
  <div className={`avatar-circle ${className}`} style={{ width: size, height: size, minWidth: size, background: color, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 700, fontSize: size * 0.36, fontFamily: "'DM Sans', sans-serif" }}>
    {initials}
  </div>
);

const Badge = ({ text, color = "#3b82f6" }) => (
  <span style={{ background: color + "22", color: color, border: `1px solid ${color}44`, borderRadius: 6, padding: "2px 10px", fontSize: 11, fontWeight: 600, fontFamily: "'DM Sans', sans-serif" }}>{text}</span>
);

const StatusDot = ({ status }) => {
  const colors = { "Available": "#22c55e", "Filling Fast": "#f59e0b", "Full": "#ef4444" };
  return <span style={{ display: "inline-flex", alignItems: "center", gap: 5, fontSize: 12, fontWeight: 600, color: colors[status] || "#64748b" }}>
    <span style={{ width: 7, height: 7, borderRadius: "50%", background: colors[status] || "#64748b", display: "inline-block" }} />
    {status}
  </span>;
};

// ─── MAIN APP ─────────────────────────────────────────────────────────────────

export default function HorizonCore() {
  const [page, setPage] = useState("login");
  const [dark, setDark] = useState(false);
  const [user, setUser] = useState(null);
  const [activeCommunity, setActiveCommunity] = useState(null);
  const [activeClub, setActiveClub] = useState(null);
  const [activeStudent, setActiveStudent] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [communityPosts, setCommunityPosts] = useState(COMMUNITY_POSTS.map(p => ({ ...p, userVote: 0 })));
  const [feedPosts, setFeedPosts] = useState(FEED_POSTS.map(p => ({ ...p, liked: false })));
  const [announcements, setAnnouncements] = useState(ANNOUNCEMENTS);
  const [sportsSlots, setSportsSlots] = useState(SPORTS_SLOTS);
  const [rsvpEvents, setRsvpEvents] = useState({});
  const [hackTeam, setHackTeam] = useState(null);
  const [selectedHack, setSelectedHack] = useState(null);
  const [stealthMode, setStealthMode] = useState(false);
  const [calMonth, setCalMonth] = useState(new Date(2025, 2, 1));
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [loginForm, setLoginForm] = useState({ email: "", password: "" });
  const [loginError, setLoginError] = useState("");
  const [signupMode, setSignupMode] = useState(false);
  const [notifCount, setNotifCount] = useState(3);
  const [toast, setToast] = useState(null);

  const showToast = (msg, type = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 2800);
  };

  const t = dark ? {
    bg: "#0f172a", card: "#1e293b", border: "#334155", text: "#f1f5f9", sub: "#94a3b8", input: "#1e293b", sidebar: "#0f172a", nav: "#1e293b"
  } : {
    bg: "#f0f4ff", card: "#ffffff", border: "#e2e8f0", text: "#0f172a", sub: "#64748b", input: "#f8fafc", sidebar: "#ffffff", nav: "#ffffff"
  };

  const primaryBlue = "#1d4ed8";
  const primaryPurple = "#7c3aed";

  const handleLogin = (asGuest = false) => {
    if (asGuest) {
      setUser({ name: "Guest User", email: "guest@nhce.edu.in", dept: "CSE", year: 2, avatar: "GU", color: "#64748b", isGuest: true });
      setPage("feed");
      return;
    }
    if (loginForm.email === "admin@nhce.edu.in" && loginForm.password === "admin123") {
      setUser({ name: "NHCE Admin", email: "admin@nhce.edu.in", dept: "Admin", year: 0, avatar: "AD", color: "#1d4ed8", isAdmin: true });
      setPage("feed");
      return;
    }
    if (loginForm.email.endsWith("@nhce.edu.in") && loginForm.password.length >= 6) {
      setUser({ name: "Aarav Mehta", email: loginForm.email, dept: "CSE", year: 3, avatar: "AM", color: "#3b82f6" });
      setPage("feed");
      return;
    }
    setLoginError("Please use your @nhce.edu.in email and a valid password.");
  };

  const searchResults = searchQuery.length > 1 ? [
    ...STUDENTS.filter(s => s.name.toLowerCase().includes(searchQuery.toLowerCase()) || s.dept.toLowerCase().includes(searchQuery.toLowerCase()) || s.skills.some(sk => sk.toLowerCase().includes(searchQuery.toLowerCase()))).map(s => ({ ...s, type: "student" })),
    ...CLUBS.filter(c => c.name.toLowerCase().includes(searchQuery.toLowerCase())).map(c => ({ ...c, type: "club" })),
    ...COMMUNITIES.filter(c => c.name.toLowerCase().includes(searchQuery.toLowerCase())).map(c => ({ ...c, type: "community" })),
  ] : [];

  const navItems = [
    { id: "feed", label: "Feed", icon: "🏠" },
    { id: "communities", label: "Communities", icon: "👥" },
    { id: "clubs", label: "Clubs", icon: "🏛️" },
    { id: "calendar", label: "Calendar", icon: "📅" },
    { id: "announcements", label: "Announcements", icon: "📢" },
    { id: "collab", label: "AI Collab Match", icon: "🤖" },
    { id: "sports", label: "Find Your Crew", icon: "🏏" },
    { id: "profile", label: "My Profile", icon: "👤" },
  ];

  const styles = `
    @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&family=Syne:wght@700;800&display=swap');
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: 'DM Sans', sans-serif; }
    ::-webkit-scrollbar { width: 6px; }
    ::-webkit-scrollbar-track { background: transparent; }
    ::-webkit-scrollbar-thumb { background: #334155; border-radius: 3px; }
    .hc-app { min-height: 100vh; transition: background 0.3s; }
    .hc-layout { display: flex; min-height: 100vh; }
    .hc-sidebar { width: 240px; min-width: 240px; position: fixed; top: 0; left: 0; height: 100vh; overflow-y: auto; z-index: 100; transition: background 0.3s; }
    .hc-main { margin-left: 240px; flex: 1; max-width: calc(100vw - 240px); }
    .hc-topbar { position: sticky; top: 0; z-index: 90; padding: 12px 24px; display: flex; align-items: center; gap: 12px; backdrop-filter: blur(12px); border-bottom: 1px solid; }
    .hc-feed-layout { display: grid; grid-template-columns: 1fr 300px; gap: 20px; padding: 20px 24px; max-width: 1100px; }
    .hc-card { border-radius: 16px; border: 1px solid; transition: box-shadow 0.2s, transform 0.15s; }
    .hc-card:hover { box-shadow: 0 8px 32px rgba(29,78,216,0.1); }
    .hc-btn { border: none; cursor: pointer; border-radius: 10px; font-family: 'DM Sans', sans-serif; font-weight: 600; transition: all 0.15s; }
    .hc-btn:hover { transform: translateY(-1px); }
    .hc-btn:active { transform: translateY(0); }
    .hc-input { border-radius: 10px; border: 1.5px solid; font-family: 'DM Sans', sans-serif; outline: none; transition: border 0.2s; padding: 10px 14px; font-size: 14px; width: 100%; }
    .hc-input:focus { border-color: #1d4ed8; }
    .nav-item { display: flex; align-items: center; gap: 10px; padding: 10px 16px; border-radius: 12px; cursor: pointer; transition: all 0.15s; font-size: 14px; font-weight: 500; text-decoration: none; }
    .nav-item:hover { background: rgba(29,78,216,0.08); }
    .nav-item.active { background: rgba(29,78,216,0.12); color: #1d4ed8; font-weight: 600; }
    .story-scroll { display: flex; gap: 16px; overflow-x: auto; padding-bottom: 8px; scrollbar-width: none; }
    .story-scroll::-webkit-scrollbar { display: none; }
    .story-item { display: flex; flex-direction: column; align-items: center; gap: 6px; cursor: pointer; flex-shrink: 0; }
    .story-ring { width: 62px; height: 62px; border-radius: 50%; padding: 3px; background: linear-gradient(135deg, #1d4ed8, #7c3aed); }
    .story-inner { width: 100%; height: 100%; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 24px; border: 2.5px solid; }
    .post-card { border-radius: 16px; border: 1px solid; padding: 18px; margin-bottom: 14px; transition: box-shadow 0.2s; }
    .post-card:hover { box-shadow: 0 4px 20px rgba(0,0,0,0.08); }
    .upvote-btn { background: none; border: none; cursor: pointer; padding: 4px 10px; border-radius: 8px; display: flex; align-items: center; gap: 5px; font-weight: 600; font-size: 13px; font-family: 'DM Sans', sans-serif; transition: all 0.15s; }
    .upvote-btn:hover { background: rgba(29,78,216,0.08); }
    .comm-card { border-radius: 14px; border: 1px solid; padding: 16px; cursor: pointer; transition: all 0.2s; }
    .comm-card:hover { transform: translateY(-2px); box-shadow: 0 8px 24px rgba(29,78,216,0.1); border-color: #1d4ed8; }
    .club-card { border-radius: 16px; border: 1px solid; padding: 20px; cursor: pointer; transition: all 0.2s; }
    .club-card:hover { transform: translateY(-2px); box-shadow: 0 8px 24px rgba(29,78,216,0.1); }
    .slot-card { border-radius: 14px; border: 1px solid; padding: 18px; transition: all 0.2s; }
    .slot-card:hover { box-shadow: 0 4px 20px rgba(0,0,0,0.08); }
    .cal-day { border-radius: 8px; padding: 6px; min-height: 70px; font-size: 12px; cursor: pointer; transition: background 0.15s; }
    .cal-day:hover { background: rgba(29,78,216,0.06); }
    .cal-event-dot { border-radius: 4px; padding: 2px 5px; font-size: 10px; font-weight: 600; margin-top: 2px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .toast { position: fixed; bottom: 28px; right: 28px; z-index: 9999; padding: 14px 22px; border-radius: 12px; font-weight: 600; font-size: 14px; font-family: 'DM Sans', sans-serif; box-shadow: 0 8px 32px rgba(0,0,0,0.18); animation: slideUp 0.3s ease; }
    @keyframes slideUp { from { transform: translateY(20px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
    .match-bar { height: 8px; border-radius: 4px; background: #e2e8f0; overflow: hidden; }
    .match-fill { height: 100%; border-radius: 4px; background: linear-gradient(90deg, #1d4ed8, #7c3aed); transition: width 0.8s ease; }
    .skill-tag { display: inline-block; padding: 4px 10px; border-radius: 20px; font-size: 12px; font-weight: 600; background: rgba(29,78,216,0.1); color: #1d4ed8; margin: 2px; }
    .search-dropdown { position: absolute; top: 100%; left: 0; right: 0; border-radius: 14px; border: 1.5px solid; box-shadow: 0 12px 40px rgba(0,0,0,0.12); z-index: 999; max-height: 380px; overflow-y: auto; }
    @media (max-width: 900px) {
      .hc-sidebar { transform: translateX(-100%); transition: transform 0.3s; }
      .hc-sidebar.open { transform: translateX(0); }
      .hc-main { margin-left: 0; max-width: 100vw; }
      .hc-feed-layout { grid-template-columns: 1fr; }
      .right-sidebar { display: none; }
    }
    .mobile-menu-btn { display: none; }
    @media (max-width: 900px) { .mobile-menu-btn { display: flex; } }
    .overlay { display: none; position: fixed; inset: 0; background: rgba(0,0,0,0.4); z-index: 99; }
    @media (max-width: 900px) { .overlay.show { display: block; } }
  `;

  // ─── LOGIN PAGE ─────────────────────────────────────────────────────────────
  if (page === "login") {
    return (
      <>
        <style>{styles}</style>
        <div style={{ minHeight: "100vh", background: dark ? "#0f172a" : "linear-gradient(135deg, #eff6ff 0%, #f5f3ff 50%, #eff6ff 100%)", display: "flex", alignItems: "center", justifyContent: "center", padding: 20, position: "relative", overflow: "hidden" }}>
          {/* Background blobs */}
          <div style={{ position: "absolute", top: -120, left: -120, width: 400, height: 400, borderRadius: "50%", background: "rgba(29,78,216,0.08)", filter: "blur(60px)" }} />
          <div style={{ position: "absolute", bottom: -80, right: -80, width: 300, height: 300, borderRadius: "50%", background: "rgba(124,58,237,0.1)", filter: "blur(60px)" }} />

          <div style={{ width: "100%", maxWidth: 440, position: "relative" }}>
            {/* Logo */}
            <div style={{ textAlign: "center", marginBottom: 32 }}>
              <div style={{ display: "inline-flex", alignItems: "center", gap: 12, marginBottom: 10 }}>
                <div style={{ width: 48, height: 48, borderRadius: 14, background: "linear-gradient(135deg, #1d4ed8, #7c3aed)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, boxShadow: "0 8px 24px rgba(29,78,216,0.3)" }}>🌐</div>
                <div>
                  <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 28, background: "linear-gradient(135deg, #1d4ed8, #7c3aed)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", lineHeight: 1 }}>Horizon Core</div>
                  <div style={{ fontSize: 12, color: "#64748b", fontWeight: 500 }}>NHCE Smart Campus Network</div>
                </div>
              </div>
            </div>

            <div style={{ background: "#fff", borderRadius: 24, padding: "36px 32px", boxShadow: "0 20px 60px rgba(29,78,216,0.12)", border: "1.5px solid #e2e8f0" }}>
              <div style={{ display: "flex", gap: 8, marginBottom: 24, background: "#f1f5f9", borderRadius: 12, padding: 4 }}>
                <button onClick={() => setSignupMode(false)} className="hc-btn" style={{ flex: 1, padding: "8px 0", background: !signupMode ? "#fff" : "transparent", color: !signupMode ? primaryBlue : "#64748b", fontSize: 14, boxShadow: !signupMode ? "0 2px 8px rgba(0,0,0,0.08)" : "none" }}>Login</button>
                <button onClick={() => setSignupMode(true)} className="hc-btn" style={{ flex: 1, padding: "8px 0", background: signupMode ? "#fff" : "transparent", color: signupMode ? primaryBlue : "#64748b", fontSize: 14, boxShadow: signupMode ? "0 2px 8px rgba(0,0,0,0.08)" : "none" }}>Sign Up</button>
              </div>

              {!signupMode ? (
                <>
                  <div style={{ marginBottom: 14 }}>
                    <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "#374151", marginBottom: 6 }}>College Email</label>
                    <input className="hc-input" placeholder="yourname@nhce.edu.in" value={loginForm.email} onChange={e => { setLoginForm(f => ({ ...f, email: e.target.value })); setLoginError(""); }} style={{ background: "#f8fafc", border: "1.5px solid #e2e8f0", color: "#0f172a" }} />
                  </div>
                  <div style={{ marginBottom: 8 }}>
                    <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "#374151", marginBottom: 6 }}>Password</label>
                    <input className="hc-input" type="password" placeholder="••••••••" value={loginForm.password} onChange={e => { setLoginForm(f => ({ ...f, password: e.target.value })); setLoginError(""); }} style={{ background: "#f8fafc", border: "1.5px solid #e2e8f0", color: "#0f172a" }} onKeyDown={e => e.key === "Enter" && handleLogin()} />
                  </div>
                  {loginError && <div style={{ color: "#ef4444", fontSize: 12, marginBottom: 12, fontWeight: 500 }}>⚠ {loginError}</div>}
                  <button onClick={() => handleLogin()} className="hc-btn" style={{ width: "100%", padding: "12px 0", background: "linear-gradient(135deg, #1d4ed8, #7c3aed)", color: "#fff", fontSize: 15, marginTop: 8, boxShadow: "0 4px 16px rgba(29,78,216,0.3)", borderRadius: 12 }}>Login →</button>
                  <div style={{ textAlign: "center", margin: "16px 0", color: "#94a3b8", fontSize: 12 }}>— or —</div>
                  <button onClick={() => handleLogin(true)} className="hc-btn" style={{ width: "100%", padding: "11px 0", background: "transparent", border: "1.5px solid #e2e8f0", color: "#374151", fontSize: 14, borderRadius: 12 }}>👻 Continue as Guest</button>
                  <div style={{ marginTop: 16, padding: "12px", background: "#eff6ff", borderRadius: 10, fontSize: 12, color: "#1d4ed8" }}>
                    <strong>Demo:</strong> admin@nhce.edu.in / admin123 &nbsp;|&nbsp; Any @nhce.edu.in email (6+ char password)
                  </div>
                </>
              ) : (
                <>
                  {["Full Name", "College Email", "Department", "Year", "Password"].map((field, i) => (
                    <div key={field} style={{ marginBottom: 12 }}>
                      <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "#374151", marginBottom: 5 }}>{field}</label>
                      {field === "Department" ? (
                        <select className="hc-input" style={{ background: "#f8fafc", border: "1.5px solid #e2e8f0", color: "#0f172a" }}>
                          <option>CSE</option><option>AI/ML</option><option>Data Science</option><option>Applied Science</option>
                        </select>
                      ) : field === "Year" ? (
                        <select className="hc-input" style={{ background: "#f8fafc", border: "1.5px solid #e2e8f0", color: "#0f172a" }}>
                          <option>1st Year</option><option>2nd Year</option><option>3rd Year</option><option>4th Year</option>
                        </select>
                      ) : (
                        <input className="hc-input" placeholder={field === "College Email" ? "yourname@nhce.edu.in" : ""} type={field === "Password" ? "password" : "text"} style={{ background: "#f8fafc", border: "1.5px solid #e2e8f0", color: "#0f172a" }} />
                      )}
                    </div>
                  ))}
                  <button onClick={() => { setSignupMode(false); showToast("Account created! Please login."); }} className="hc-btn" style={{ width: "100%", padding: "12px 0", background: "linear-gradient(135deg, #1d4ed8, #7c3aed)", color: "#fff", fontSize: 15, marginTop: 8, boxShadow: "0 4px 16px rgba(29,78,216,0.3)", borderRadius: 12 }}>Create Account →</button>
                  <div style={{ marginTop: 10, fontSize: 11, color: "#94a3b8", textAlign: "center" }}>Only @nhce.edu.in emails accepted</div>
                </>
              )}
            </div>
          </div>
        </div>
      </>
    );
  }

  // ─── COMMUNITY DETAIL ────────────────────────────────────────────────────────
  if (page === "community-detail" && activeCommunity) {
    const comm = COMMUNITIES.find(c => c.id === activeCommunity);
    const posts = communityPosts.filter(p => p.community === activeCommunity);
    return (
      <>
        <style>{styles}</style>
        <div className="hc-app" style={{ background: t.bg, minHeight: "100vh" }}>
          <AppLayout user={user} page={page} setPage={setPage} dark={dark} setDark={setDark} t={t} navItems={navItems} searchQuery={searchQuery} setSearchQuery={setSearchQuery} searchResults={searchResults} searchOpen={searchOpen} setSearchOpen={setSearchOpen} notifCount={notifCount} mobileMenuOpen={mobileMenuOpen} setMobileMenuOpen={setMobileMenuOpen} setActiveStudent={setActiveStudent}>
            <div style={{ padding: "24px", maxWidth: 750 }}>
              <button onClick={() => setPage("communities")} className="hc-btn" style={{ marginBottom: 18, background: "transparent", color: t.sub, border: `1px solid ${t.border}`, padding: "7px 14px", fontSize: 13 }}>← Back</button>
              <div className="hc-card" style={{ background: t.card, borderColor: t.border, padding: 24, marginBottom: 20 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                  <div style={{ fontSize: 44 }}>{comm.icon}</div>
                  <div>
                    <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 22, color: t.text }}>{comm.name}</div>
                    <div style={{ color: t.sub, fontSize: 14, marginTop: 2 }}>{comm.desc}</div>
                    <div style={{ display: "flex", gap: 16, marginTop: 8 }}>
                      <span style={{ fontSize: 13, color: t.sub }}>👥 {comm.members.toLocaleString()} members</span>
                      {comm.studentCreated && <span style={{ fontSize: 12, color: primaryPurple, fontWeight: 600 }}>Student Community · Created by {comm.creator}</span>}
                    </div>
                  </div>
                  <button className="hc-btn" onClick={() => showToast(`Joined ${comm.name}!`)} style={{ marginLeft: "auto", background: primaryBlue, color: "#fff", padding: "9px 20px", fontSize: 14 }}>+ Join</button>
                </div>
              </div>
              {posts.length === 0 && <div style={{ textAlign: "center", color: t.sub, padding: 40 }}>No posts yet. Be the first to post!</div>}
              {posts.map(post => (
                <div key={post.id} className="post-card" style={{ background: t.card, borderColor: t.border, color: t.text }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
                    <Avatar initials={post.avatar} color={post.color} size={36} />
                    <div>
                      <div style={{ fontWeight: 600, fontSize: 14, color: t.text }}>{post.author}</div>
                      <div style={{ fontSize: 12, color: t.sub }}>{post.time}</div>
                    </div>
                    <Badge text={post.flair} color={post.flair === "Help" ? "#f59e0b" : post.flair === "Project" ? "#7c3aed" : post.flair === "Discussion" ? "#3b82f6" : "#10b981"} />
                  </div>
                  <div style={{ fontWeight: 700, fontSize: 16, color: t.text, marginBottom: 8 }}>{post.title}</div>
                  <div style={{ fontSize: 14, color: t.sub, lineHeight: 1.6, marginBottom: 14 }}>{post.body}</div>
                  <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                    <button className="upvote-btn" onClick={() => {
                      setCommunityPosts(ps => ps.map(p => p.id === post.id ? { ...p, upvotes: p.userVote === 1 ? p.upvotes - 1 : p.upvotes + 1, userVote: p.userVote === 1 ? 0 : 1 } : p));
                    }} style={{ color: post.userVote === 1 ? primaryBlue : t.sub, background: post.userVote === 1 ? "rgba(29,78,216,0.1)" : "transparent" }}>
                      ▲ {post.upvotes}
                    </button>
                    <button className="upvote-btn" style={{ color: t.sub }}>💬 {post.comments}</button>
                    <button className="upvote-btn" onClick={() => showToast("Post shared!")} style={{ color: t.sub }}>↗ Share</button>
                  </div>
                </div>
              ))}
            </div>
          </AppLayout>
        </div>
        {toast && <div className="toast" style={{ background: toast.type === "success" ? "#10b981" : "#ef4444", color: "#fff" }}>{toast.msg}</div>}
      </>
    );
  }

  // ─── CLUB DETAIL ─────────────────────────────────────────────────────────────
  if (page === "club-detail" && activeClub) {
    const club = CLUBS.find(c => c.id === activeClub);
    const clubPosts = FEED_POSTS.filter(p => p.clubId === activeClub);
    return (
      <>
        <style>{styles}</style>
        <div className="hc-app" style={{ background: t.bg, minHeight: "100vh" }}>
          <AppLayout user={user} page={page} setPage={setPage} dark={dark} setDark={setDark} t={t} navItems={navItems} searchQuery={searchQuery} setSearchQuery={setSearchQuery} searchResults={searchResults} searchOpen={searchOpen} setSearchOpen={setSearchOpen} notifCount={notifCount} mobileMenuOpen={mobileMenuOpen} setMobileMenuOpen={setMobileMenuOpen} setActiveStudent={setActiveStudent}>
            <div style={{ padding: "24px", maxWidth: 750 }}>
              <button onClick={() => setPage("clubs")} className="hc-btn" style={{ marginBottom: 18, background: "transparent", color: t.sub, border: `1px solid ${t.border}`, padding: "7px 14px", fontSize: 13 }}>← Back to Clubs</button>
              <div className="hc-card" style={{ background: t.card, borderColor: t.border, padding: 28, marginBottom: 20 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
                  <div style={{ width: 70, height: 70, borderRadius: 20, background: club.color + "22", border: `2px solid ${club.color}44`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 36 }}>{club.emoji}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 24, color: t.text }}>{club.name}</div>
                    <div style={{ color: t.sub, fontSize: 14, marginTop: 4, maxWidth: 400 }}>{club.desc}</div>
                    <div style={{ marginTop: 8, display: "flex", gap: 20 }}>
                      <span style={{ fontSize: 13, color: t.sub }}>👥 {club.members} members</span>
                      <span style={{ fontSize: 13, color: "#22c55e", fontWeight: 600 }}>● Active</span>
                    </div>
                  </div>
                  <button className="hc-btn" onClick={() => showToast(`Following ${club.name}!`)} style={{ background: club.color, color: "#fff", padding: "10px 22px", fontSize: 14 }}>+ Follow</button>
                </div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, marginBottom: 20 }}>
                {["📅 Upcoming Events", "📢 Announcements", "👤 Members"].map(item => (
                  <div key={item} className="hc-card" style={{ background: t.card, borderColor: t.border, padding: "14px 16px", textAlign: "center", cursor: "pointer", fontSize: 13, fontWeight: 600, color: t.text }}>
                    {item}
                  </div>
                ))}
              </div>
              <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 18, color: t.text, marginBottom: 14 }}>Recent Posts</div>
              {clubPosts.length === 0 && <div style={{ textAlign: "center", color: t.sub, padding: 32 }}>No posts yet from this club.</div>}
              {clubPosts.map(post => (
                <div key={post.id} className="post-card" style={{ background: t.card, borderColor: t.border }}>
                  <div style={{ fontWeight: 600, color: t.text, marginBottom: 8 }}>{post.content}</div>
                  <div style={{ display: "flex", gap: 16, color: t.sub, fontSize: 13 }}>
                    <span>{post.time}</span>
                    <span>❤️ {post.likes}</span>
                    <span>💬 {post.comments}</span>
                  </div>
                </div>
              ))}
              {clubPosts.length === 0 && (
                <div className="post-card" style={{ background: t.card, borderColor: t.border }}>
                  <div style={{ fontWeight: 600, color: t.text, marginBottom: 8 }}>🎉 Welcome to {club.name}! Follow us for updates on events, auditions, and more.</div>
                  <div style={{ color: t.sub, fontSize: 13 }}>2d ago · 42 likes</div>
                </div>
              )}
            </div>
          </AppLayout>
        </div>
        {toast && <div className="toast" style={{ background: "#10b981", color: "#fff" }}>{toast.msg}</div>}
      </>
    );
  }

  // ─── STUDENT PROFILE ─────────────────────────────────────────────────────────
  if (page === "student-profile" && activeStudent) {
    const student = STUDENTS.find(s => s.id === activeStudent) || STUDENTS[0];
    const studentProjects = PROJECTS.filter(p => p.team.includes(student.id));
    return (
      <>
        <style>{styles}</style>
        <div className="hc-app" style={{ background: t.bg, minHeight: "100vh" }}>
          <AppLayout user={user} page={page} setPage={setPage} dark={dark} setDark={setDark} t={t} navItems={navItems} searchQuery={searchQuery} setSearchQuery={setSearchQuery} searchResults={searchResults} searchOpen={searchOpen} setSearchOpen={setSearchOpen} notifCount={notifCount} mobileMenuOpen={mobileMenuOpen} setMobileMenuOpen={setMobileMenuOpen} setActiveStudent={setActiveStudent}>
            <div style={{ padding: "24px", maxWidth: 780 }}>
              <button onClick={() => history.back() || setPage("collab")} className="hc-btn" style={{ marginBottom: 18, background: "transparent", color: t.sub, border: `1px solid ${t.border}`, padding: "7px 14px", fontSize: 13 }}>← Back</button>
              {/* Profile Header */}
              <div className="hc-card" style={{ background: t.card, borderColor: t.border, padding: 28, marginBottom: 18 }}>
                <div style={{ display: "flex", gap: 20, alignItems: "flex-start" }}>
                  <Avatar initials={student.avatar} color={student.color} size={80} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 26, color: t.text }}>{student.name}</div>
                    <div style={{ color: t.sub, fontSize: 15, marginTop: 2 }}>{student.dept} · {student.year}rd Year · NHCE Bangalore</div>
                    <div style={{ marginTop: 8, fontSize: 14, color: t.text, fontStyle: "italic" }}>"{student.bio}"</div>
                    <div style={{ marginTop: 12, display: "flex", gap: 10, flexWrap: "wrap" }}>
                      {student.skills.map(s => <span key={s} className="skill-tag">{s}</span>)}
                    </div>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                    <button className="hc-btn" onClick={() => showToast(`Connection request sent to ${student.name}!`)} style={{ background: primaryBlue, color: "#fff", padding: "9px 20px", fontSize: 14 }}>+ Connect</button>
                    <button className="hc-btn" onClick={() => showToast("Message feature coming soon!")} style={{ background: "transparent", color: t.text, border: `1.5px solid ${t.border}`, padding: "9px 20px", fontSize: 14 }}>💬 Message</button>
                  </div>
                </div>
                <div style={{ display: "flex", gap: 32, marginTop: 20, paddingTop: 20, borderTop: `1px solid ${t.border}` }}>
                  <div style={{ textAlign: "center" }}>
                    <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 22, color: primaryBlue }}>{student.karma}</div>
                    <div style={{ fontSize: 12, color: t.sub }}>Collab Karma</div>
                  </div>
                  <div style={{ textAlign: "center" }}>
                    <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 22, color: primaryPurple }}>{student.match}%</div>
                    <div style={{ fontSize: 12, color: t.sub }}>Your Match</div>
                  </div>
                  <div style={{ textAlign: "center" }}>
                    <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 22, color: "#10b981" }}>{studentProjects.length}</div>
                    <div style={{ fontSize: 12, color: t.sub }}>Projects</div>
                  </div>
                  <div style={{ flex: 1, display: "flex", gap: 12, justifyContent: "flex-end", alignItems: "center" }}>
                    <a href="#" style={{ fontSize: 13, color: primaryBlue, textDecoration: "none" }}>🔗 GitHub</a>
                    <a href="#" style={{ fontSize: 13, color: primaryBlue, textDecoration: "none" }}>🔗 LinkedIn</a>
                  </div>
                </div>
              </div>
              {/* Projects */}
              {studentProjects.length > 0 && (
                <div className="hc-card" style={{ background: t.card, borderColor: t.border, padding: 24, marginBottom: 18 }}>
                  <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 18, color: t.text, marginBottom: 16 }}>🛠 Projects</div>
                  {studentProjects.map(proj => (
                    <div key={proj.id} style={{ padding: "14px 0", borderBottom: `1px solid ${t.border}` }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                        <div style={{ fontWeight: 700, color: t.text, fontSize: 15 }}>{proj.title}</div>
                        <Badge text={proj.status} color={proj.status === "Ongoing" ? "#3b82f6" : "#10b981"} />
                      </div>
                      <div style={{ color: t.sub, fontSize: 13, marginTop: 4 }}>{proj.desc}</div>
                      <div style={{ marginTop: 8, display: "flex", gap: 6, flexWrap: "wrap" }}>
                        {proj.stack.map(s => <span key={s} style={{ background: dark ? "#334155" : "#f1f5f9", color: t.sub, borderRadius: 6, padding: "2px 8px", fontSize: 11, fontWeight: 600 }}>{s}</span>)}
                      </div>
                    </div>
                  ))}
                </div>
              )}
              {/* Achievements */}
              <div className="hc-card" style={{ background: t.card, borderColor: t.border, padding: 24 }}>
                <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 18, color: t.text, marginBottom: 16 }}>🏆 Achievements & Certifications</div>
                {[
                  { title: "Google Cloud Certified — Associate", date: "Jan 2025", desc: "Professional Cloud Engineer track completed.", proof: true },
                  { title: "Smart India Hackathon — Top 10", date: "Dec 2024", desc: "National level SIH, problem statement from MoE.", proof: true },
                  { title: "Coursera Deep Learning Specialization", date: "Nov 2024", desc: "Andrew Ng's 5-course specialization, 96% grade.", proof: true },
                ].map((ach, i) => (
                  <div key={i} style={{ display: "flex", gap: 14, padding: "14px 0", borderBottom: i < 2 ? `1px solid ${t.border}` : "none" }}>
                    <div style={{ width: 42, height: 42, borderRadius: 12, background: "rgba(245,158,11,0.1)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, flexShrink: 0 }}>🏅</div>
                    <div>
                      <div style={{ fontWeight: 700, color: t.text, fontSize: 14 }}>{ach.title}</div>
                      <div style={{ color: t.sub, fontSize: 13, marginTop: 2 }}>{ach.desc}</div>
                      <div style={{ marginTop: 4, display: "flex", gap: 10, alignItems: "center" }}>
                        <span style={{ fontSize: 12, color: t.sub }}>{ach.date}</span>
                        {ach.proof && <a href="#" style={{ fontSize: 12, color: primaryBlue }}>View Certificate →</a>}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </AppLayout>
        </div>
        {toast && <div className="toast" style={{ background: "#10b981", color: "#fff" }}>{toast.msg}</div>}
      </>
    );
  }

  // ─── MAIN PAGES ──────────────────────────────────────────────────────────────
  const renderPage = () => {
    switch (page) {
      case "feed": return <FeedPage t={t} dark={dark} feedPosts={feedPosts} setFeedPosts={setFeedPosts} showToast={showToast} setPage={setPage} setActiveClub={setActiveClub} primaryBlue={primaryBlue} primaryPurple={primaryPurple} setActiveStudent={setActiveStudent} />;
      case "communities": return <CommunitiesPage t={t} dark={dark} communityPosts={communityPosts} setCommunityPosts={setCommunityPosts} setPage={setPage} setActiveCommunity={setActiveCommunity} showToast={showToast} primaryBlue={primaryBlue} primaryPurple={primaryPurple} />;
      case "clubs": return <ClubsPage t={t} dark={dark} setPage={setPage} setActiveClub={setActiveClub} showToast={showToast} primaryBlue={primaryBlue} />;
      case "calendar": return <CalendarPage t={t} dark={dark} events={EVENTS} rsvpEvents={rsvpEvents} setRsvpEvents={setRsvpEvents} showToast={showToast} calMonth={calMonth} setCalMonth={setCalMonth} primaryBlue={primaryBlue} />;
      case "announcements": return <AnnouncementsPage t={t} dark={dark} announcements={announcements} setAnnouncements={setAnnouncements} showToast={showToast} primaryBlue={primaryBlue} user={user} />;
      case "collab": return <CollabPage t={t} dark={dark} showToast={showToast} primaryBlue={primaryBlue} primaryPurple={primaryPurple} hackTeam={hackTeam} setHackTeam={setHackTeam} selectedHack={selectedHack} setSelectedHack={setSelectedHack} setPage={setPage} setActiveStudent={setActiveStudent} />;
      case "sports": return <SportsPage t={t} dark={dark} sportsSlots={sportsSlots} setSportsSlots={setSportsSlots} showToast={showToast} primaryBlue={primaryBlue} />;
      case "profile": return <ProfilePage t={t} dark={dark} user={user} stealthMode={stealthMode} setStealthMode={setStealthMode} showToast={showToast} primaryBlue={primaryBlue} primaryPurple={primaryPurple} setPage={setPage} setActiveStudent={setActiveStudent} />;
      default: return null;
    }
  };

  return (
    <>
      <style>{styles}</style>
      <div className="hc-app" style={{ background: t.bg }}>
        <AppLayout user={user} page={page} setPage={setPage} dark={dark} setDark={setDark} t={t} navItems={navItems} searchQuery={searchQuery} setSearchQuery={setSearchQuery} searchResults={searchResults} searchOpen={searchOpen} setSearchOpen={setSearchOpen} notifCount={notifCount} mobileMenuOpen={mobileMenuOpen} setMobileMenuOpen={setMobileMenuOpen} setActiveStudent={setActiveStudent} setPage2={setPage}>
          {renderPage()}
        </AppLayout>
      </div>
      {toast && <div className="toast" style={{ background: toast.type === "success" ? "#10b981" : "#ef4444", color: "#fff" }}>{toast.msg}</div>}
    </>
  );
}

// ─── APP LAYOUT ───────────────────────────────────────────────────────────────
function AppLayout({ children, user, page, setPage, dark, setDark, t, navItems, searchQuery, setSearchQuery, searchResults, searchOpen, setSearchOpen, notifCount, mobileMenuOpen, setMobileMenuOpen, setActiveStudent }) {
  const primaryBlue = "#1d4ed8";
  const searchRef = useRef(null);

  useEffect(() => {
    const handler = (e) => { if (searchRef.current && !searchRef.current.contains(e.target)) setSearchOpen(false); };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div className="hc-layout">
      {/* Mobile Overlay */}
      <div className={`overlay ${mobileMenuOpen ? "show" : ""}`} onClick={() => setMobileMenuOpen(false)} />

      {/* Sidebar */}
      <div className={`hc-sidebar ${mobileMenuOpen ? "open" : ""}`} style={{ background: t.sidebar, borderRight: `1px solid ${t.border}` }}>
        <div style={{ padding: "20px 16px 12px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 24 }}>
            <div style={{ width: 36, height: 36, borderRadius: 10, background: "linear-gradient(135deg, #1d4ed8, #7c3aed)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>🌐</div>
            <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 18, background: "linear-gradient(135deg, #1d4ed8, #7c3aed)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Horizon Core</div>
          </div>
          {user && (
            <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", borderRadius: 12, background: dark ? "#1e293b" : "#f0f4ff", marginBottom: 16, cursor: "pointer" }} onClick={() => setPage("profile")}>
              <div style={{ width: 36, height: 36, borderRadius: "50%", background: user.color, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 700, fontSize: 14 }}>{user.avatar}</div>
              <div>
                <div style={{ fontWeight: 600, fontSize: 13, color: t.text }}>{user.name}</div>
                <div style={{ fontSize: 11, color: "#64748b" }}>{user.dept}{user.isGuest ? " · Guest" : user.isAdmin ? " · Admin" : ""}</div>
              </div>
            </div>
          )}
          <nav>
            {navItems.map(item => (
              <div key={item.id} className={`nav-item ${page === item.id ? "active" : ""}`} onClick={() => { setPage(item.id); setMobileMenuOpen(false); }} style={{ color: page === item.id ? "#1d4ed8" : t.text, marginBottom: 2 }}>
                <span style={{ fontSize: 18 }}>{item.icon}</span>
                <span style={{ fontSize: 14 }}>{item.label}</span>
              </div>
            ))}
          </nav>
        </div>
        <div style={{ padding: "12px 16px", borderTop: `1px solid ${t.border}`, marginTop: "auto" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <span style={{ fontSize: 13, color: t.sub }}>Dark Mode</span>
            <button onClick={() => setDark(d => !d)} style={{ width: 44, height: 24, borderRadius: 12, border: "none", cursor: "pointer", background: dark ? "#1d4ed8" : "#e2e8f0", position: "relative", transition: "background 0.2s" }}>
              <div style={{ width: 18, height: 18, borderRadius: "50%", background: "#fff", position: "absolute", top: 3, left: dark ? 23 : 3, transition: "left 0.2s", boxShadow: "0 1px 4px rgba(0,0,0,0.2)" }} />
            </button>
          </div>
        </div>
      </div>

      {/* Main */}
      <div className="hc-main">
        {/* Topbar */}
        <div className="hc-topbar" style={{ background: dark ? "rgba(15,23,42,0.9)" : "rgba(255,255,255,0.9)", borderBottomColor: t.border }}>
          <button className="hc-btn mobile-menu-btn" onClick={() => setMobileMenuOpen(m => !m)} style={{ background: "transparent", color: t.text, fontSize: 20, padding: "4px 8px" }}>☰</button>
          {/* Search */}
          <div ref={searchRef} style={{ flex: 1, maxWidth: 480, position: "relative" }}>
            <div style={{ position: "relative" }}>
              <span style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", fontSize: 16 }}>🔍</span>
              <input value={searchQuery} onChange={e => { setSearchQuery(e.target.value); setSearchOpen(true); }} onFocus={() => setSearchOpen(true)} placeholder="Search students, clubs, communities..." style={{ width: "100%", padding: "9px 12px 9px 38px", borderRadius: 12, border: `1.5px solid ${t.border}`, background: t.input, color: t.text, fontSize: 14, outline: "none", fontFamily: "'DM Sans', sans-serif" }} />
            </div>
            {searchOpen && searchResults.length > 0 && (
              <div className="search-dropdown" style={{ background: t.card, borderColor: t.border }}>
                {searchResults.map((r, i) => (
                  <div key={i} onClick={() => { if (r.type === "student") { setActiveStudent(r.id); setPage("student-profile"); } setSearchOpen(false); setSearchQuery(""); }} style={{ padding: "12px 16px", borderBottom: `1px solid ${t.border}`, cursor: "pointer", display: "flex", alignItems: "center", gap: 12 }}
                    onMouseEnter={e => e.currentTarget.style.background = dark ? "#334155" : "#f8fafc"}
                    onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
                    {r.type === "student" ? (
                      <>
                        <div style={{ width: 36, height: 36, borderRadius: "50%", background: r.color, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 700, fontSize: 13 }}>{r.avatar}</div>
                        <div style={{ flex: 1 }}>
                          <div style={{ fontWeight: 600, fontSize: 14, color: t.text }}>{r.name}</div>
                          <div style={{ fontSize: 12, color: t.sub }}>{r.dept} · {r.year}rd Year · {r.skills.slice(0, 2).join(", ")}</div>
                        </div>
                        <span style={{ fontSize: 12, fontWeight: 700, color: "#1d4ed8", background: "rgba(29,78,216,0.1)", padding: "2px 8px", borderRadius: 20 }}>{r.match}% match</span>
                      </>
                    ) : (
                      <>
                        <div style={{ width: 36, height: 36, borderRadius: 10, background: dark ? "#334155" : "#f1f5f9", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>{r.emoji || r.icon}</div>
                        <div>
                          <div style={{ fontWeight: 600, fontSize: 14, color: t.text }}>{r.name}</div>
                          <div style={{ fontSize: 12, color: t.sub }}>{r.type === "club" ? "Club" : "Community"} · {r.members} members</div>
                        </div>
                      </>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
          <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ position: "relative", cursor: "pointer" }}>
              <span style={{ fontSize: 22 }}>🔔</span>
              {notifCount > 0 && <span style={{ position: "absolute", top: -4, right: -4, width: 17, height: 17, borderRadius: "50%", background: "#ef4444", color: "#fff", fontSize: 10, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center" }}>{notifCount}</span>}
            </div>
          </div>
        </div>
        {/* Content */}
        <div style={{ minHeight: "calc(100vh - 60px)" }}>{children}</div>
      </div>
    </div>
  );
}

// ─── FEED PAGE ────────────────────────────────────────────────────────────────
function FeedPage({ t, dark, feedPosts, setFeedPosts, showToast, setPage, setActiveClub, primaryBlue, primaryPurple, setActiveStudent }) {
  return (
    <div style={{ maxWidth: 1100, padding: "20px 24px" }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 300px", gap: 20 }}>
        <div>
          {/* Stories */}
          <div className="hc-card" style={{ background: t.card, borderColor: t.border, padding: "16px 20px", marginBottom: 18 }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: t.sub, marginBottom: 12 }}>NHCE CLUBS</div>
            <div className="story-scroll">
              {CLUBS.map(club => (
                <div key={club.id} className="story-item" onClick={() => { setActiveClub(club.id); setPage("club-detail"); }}>
                  <div className="story-ring">
                    <div className="story-inner" style={{ background: dark ? "#1e293b" : "#fff", borderColor: dark ? "#0f172a" : "#fff", fontSize: 26 }}>{club.emoji}</div>
                  </div>
                  <span style={{ fontSize: 10, color: t.sub, maxWidth: 62, textAlign: "center", lineHeight: 1.3 }}>{club.name.replace("nhce_official", "NHCE Official").length > 12 ? club.name.slice(0, 10) + "…" : club.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Feed Posts */}
          {feedPosts.map(post => (
            <div key={post.id} className="post-card" style={{ background: t.card, borderColor: t.border }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
                <div style={{ width: 42, height: 42, borderRadius: 14, background: CLUBS.find(c => c.id === post.clubId)?.color + "22" || "#eff6ff", border: `1.5px solid ${CLUBS.find(c => c.id === post.clubId)?.color + "44" || "#bfdbfe"}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, cursor: "pointer" }} onClick={() => { setActiveClub(post.clubId); setPage("club-detail"); }}>{post.emoji}</div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 14, color: primaryBlue, cursor: "pointer" }} onClick={() => { setActiveClub(post.clubId); setPage("club-detail"); }}>{post.club}</div>
                  <div style={{ fontSize: 12, color: t.sub }}>{post.time}</div>
                </div>
                {post.club === "nhce_official" && <span style={{ marginLeft: "auto", background: "rgba(29,78,216,0.1)", color: primaryBlue, fontSize: 11, fontWeight: 700, padding: "3px 8px", borderRadius: 20 }}>✓ Official</span>}
              </div>
              <div style={{ fontSize: 15, color: t.text, lineHeight: 1.65, marginBottom: 14 }}>{post.content}</div>
              <div style={{ display: "flex", gap: 8, paddingTop: 12, borderTop: `1px solid ${t.border}` }}>
                <button className="upvote-btn" onClick={() => setFeedPosts(ps => ps.map(p => p.id === post.id ? { ...p, liked: !p.liked, likes: p.liked ? p.likes - 1 : p.likes + 1 } : p))} style={{ color: post.liked ? "#ef4444" : t.sub, background: post.liked ? "rgba(239,68,68,0.08)" : "transparent", fontSize: 13 }}>
                  {post.liked ? "❤️" : "🤍"} {post.likes}
                </button>
                <button className="upvote-btn" style={{ color: t.sub, fontSize: 13 }}>💬 {post.comments}</button>
                <button className="upvote-btn" onClick={() => showToast("Post shared!")} style={{ color: t.sub, fontSize: 13 }}>↗ Share</button>
              </div>
            </div>
          ))}
        </div>

        {/* Right Sidebar */}
        <div className="right-sidebar">
          {/* Trending Skills */}
          <div className="hc-card" style={{ background: t.card, borderColor: t.border, padding: 20, marginBottom: 16 }}>
            <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 16, color: t.text, marginBottom: 14 }}>🔥 Trending Skills</div>
            {[["React.js", 89], ["Python", 134], ["Machine Learning", 76], ["Flutter", 54], ["Data Analysis", 67]].map(([skill, count]) => (
              <div key={skill} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                <span style={{ fontSize: 13, color: t.text, fontWeight: 500 }}>{skill}</span>
                <span style={{ fontSize: 12, color: t.sub }}>{count} students</span>
              </div>
            ))}
          </div>
          {/* Upcoming Events */}
          <div className="hc-card" style={{ background: t.card, borderColor: t.border, padding: 20, marginBottom: 16 }}>
            <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 16, color: t.text, marginBottom: 14 }}>📅 Upcoming</div>
            {EVENTS.slice(0, 4).map(ev => (
              <div key={ev.id} style={{ display: "flex", gap: 10, alignItems: "flex-start", marginBottom: 12 }}>
                <div style={{ width: 6, height: 6, borderRadius: "50%", background: ev.color, marginTop: 5, flexShrink: 0 }} />
                <div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: t.text }}>{ev.title}</div>
                  <div style={{ fontSize: 11, color: t.sub }}>{ev.date.replace("2025-", "").replace("-", "/")}</div>
                </div>
              </div>
            ))}
          </div>
          {/* Suggested Profiles */}
          <div className="hc-card" style={{ background: t.card, borderColor: t.border, padding: 20 }}>
            <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 16, color: t.text, marginBottom: 14 }}>👥 Suggested Profiles</div>
            {STUDENTS.slice(0, 4).map(s => (
              <div key={s.id} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
                <Avatar initials={s.avatar} color={s.color} size={36} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 600, color: t.text }}>{s.name}</div>
                  <div style={{ fontSize: 11, color: t.sub }}>{s.dept} · {s.match}% match</div>
                </div>
                <button onClick={() => showToast(`Request sent to ${s.name}!`)} style={{ background: "rgba(29,78,216,0.1)", color: primaryBlue, border: "none", borderRadius: 8, padding: "4px 10px", fontSize: 12, fontWeight: 600, cursor: "pointer" }}>+ Connect</button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── COMMUNITIES PAGE ─────────────────────────────────────────────────────────
function CommunitiesPage({ t, dark, communityPosts, setCommunityPosts, setPage, setActiveCommunity, showToast, primaryBlue, primaryPurple }) {
  const [filter, setFilter] = useState("all");
  return (
    <div style={{ padding: "24px", maxWidth: 1000 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 26, color: t.text }}>Communities</div>
        <button onClick={() => showToast("Community creation form coming soon!")} className="hc-btn" style={{ background: primaryBlue, color: "#fff", padding: "10px 20px", fontSize: 14 }}>+ Create Community</button>
      </div>
      {/* Filter */}
      <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
        {["all", "official", "student"].map(f => (
          <button key={f} onClick={() => setFilter(f)} className="hc-btn" style={{ padding: "7px 16px", fontSize: 13, background: filter === f ? primaryBlue : "transparent", color: filter === f ? "#fff" : t.sub, border: `1.5px solid ${filter === f ? primaryBlue : t.border}` }}>
            {f === "all" ? "All" : f === "official" ? "Official" : "Student-Created"}
          </button>
        ))}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 14, marginBottom: 32 }}>
        {COMMUNITIES.filter(c => filter === "all" || (filter === "student" ? c.studentCreated : !c.studentCreated)).map(comm => (
          <div key={comm.id} className="comm-card" style={{ background: t.card, borderColor: t.border }} onClick={() => { setActiveCommunity(comm.id); setPage("community-detail"); }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 10 }}>
              <div style={{ fontSize: 32 }}>{comm.icon}</div>
              <div>
                <div style={{ fontWeight: 700, fontSize: 15, color: t.text }}>{comm.name}</div>
                <div style={{ fontSize: 12, color: t.sub }}>👥 {comm.members.toLocaleString()} members</div>
              </div>
              {comm.studentCreated && <span style={{ marginLeft: "auto", background: "rgba(124,58,237,0.1)", color: primaryPurple, fontSize: 10, fontWeight: 700, padding: "2px 8px", borderRadius: 20 }}>Student</span>}
            </div>
            <div style={{ fontSize: 13, color: t.sub, marginBottom: 12, lineHeight: 1.5 }}>{comm.desc}</div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <button onClick={e => { e.stopPropagation(); showToast(`Joined ${comm.name}!`); }} className="hc-btn" style={{ background: "rgba(29,78,216,0.08)", color: primaryBlue, padding: "6px 14px", fontSize: 12 }}>+ Join</button>
              <span style={{ fontSize: 12, color: t.sub }}>{communityPosts.filter(p => p.community === comm.id).length} posts</span>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Community Posts */}
      <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 20, color: t.text, marginBottom: 16 }}>Hot Posts</div>
      {communityPosts.sort((a, b) => b.upvotes - a.upvotes).map(post => {
        const comm = COMMUNITIES.find(c => c.id === post.community);
        return (
          <div key={post.id} className="post-card" style={{ background: t.card, borderColor: t.border, cursor: "pointer" }} onClick={() => { setActiveCommunity(post.community); setPage("community-detail"); }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
              <span style={{ fontSize: 18 }}>{comm?.icon}</span>
              <span style={{ fontWeight: 700, fontSize: 13, color: primaryBlue }}>{comm?.name}</span>
              <span style={{ color: t.sub, fontSize: 12 }}>· {post.time}</span>
              <Badge text={post.flair} color={post.flair === "Help" ? "#f59e0b" : post.flair === "Project" ? "#7c3aed" : post.flair === "Discussion" ? "#3b82f6" : "#10b981"} />
            </div>
            <div style={{ fontWeight: 700, fontSize: 16, color: t.text, marginBottom: 6 }}>{post.title}</div>
            <div style={{ fontSize: 13, color: t.sub, lineHeight: 1.6, marginBottom: 12 }}>{post.body}</div>
            <div style={{ display: "flex", gap: 8 }}>
              <button className="upvote-btn" onClick={e => { e.stopPropagation(); setCommunityPosts(ps => ps.map(p => p.id === post.id ? { ...p, upvotes: p.userVote === 1 ? p.upvotes - 1 : p.upvotes + 1, userVote: p.userVote === 1 ? 0 : 1 } : p)); }} style={{ color: post.userVote === 1 ? "#1d4ed8" : t.sub, background: post.userVote === 1 ? "rgba(29,78,216,0.1)" : "transparent" }}>▲ {post.upvotes}</button>
              <button className="upvote-btn" style={{ color: t.sub }}>💬 {post.comments}</button>
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ─── CLUBS PAGE ───────────────────────────────────────────────────────────────
function ClubsPage({ t, dark, setPage, setActiveClub, showToast, primaryBlue }) {
  return (
    <div style={{ padding: "24px", maxWidth: 1000 }}>
      <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 26, color: t.text, marginBottom: 6 }}>NHCE Clubs</div>
      <div style={{ color: t.sub, fontSize: 14, marginBottom: 24 }}>All 17 official clubs of New Horizon College of Engineering, Bangalore.</div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 16 }}>
        {CLUBS.map(club => (
          <div key={club.id} className="club-card" style={{ background: t.card, borderColor: t.border }} onClick={() => { setActiveClub(club.id); setPage("club-detail"); }}>
            <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 12 }}>
              <div style={{ width: 56, height: 56, borderRadius: 16, background: club.color + "18", border: `2px solid ${club.color}30`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28 }}>{club.emoji}</div>
              <div>
                <div style={{ fontWeight: 700, fontSize: 15, color: t.text }}>{club.name}</div>
                <div style={{ fontSize: 12, color: t.sub }}>👥 {club.members} members</div>
              </div>
            </div>
            <div style={{ fontSize: 13, color: t.sub, lineHeight: 1.5, marginBottom: 14 }}>{club.desc}</div>
            <div style={{ display: "flex", gap: 8 }}>
              <button onClick={e => { e.stopPropagation(); showToast(`Following ${club.name}!`); }} className="hc-btn" style={{ flex: 1, padding: "8px 0", background: club.color + "15", color: club.color, fontSize: 13 }}>+ Follow</button>
              <button onClick={e => { e.stopPropagation(); setActiveClub(club.id); setPage("club-detail"); }} className="hc-btn" style={{ padding: "8px 14px", background: "transparent", color: t.sub, border: `1px solid ${t.border}`, fontSize: 13 }}>View →</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── CALENDAR PAGE ────────────────────────────────────────────────────────────
function CalendarPage({ t, dark, events, rsvpEvents, setRsvpEvents, showToast, calMonth, setCalMonth, primaryBlue }) {
  const year = calMonth.getFullYear();
  const month = calMonth.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const categoryColors = { Academic: "#3b82f6", Sports: "#10b981", Extracurricular: "#8b5cf6", Club: "#ec4899", Hostel: "#f59e0b" };
  const [selectedDay, setSelectedDay] = useState(null);

  const getEventsForDay = (d) => {
    const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
    return events.filter(e => e.date === dateStr);
  };

  const allRsvpEvents = events.filter(e => rsvpEvents[e.id]);

  return (
    <div style={{ padding: "24px", maxWidth: 1000 }}>
      <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 26, color: t.text, marginBottom: 20 }}>Campus Calendar</div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 280px", gap: 20 }}>
        <div>
          {/* Calendar Header */}
          <div className="hc-card" style={{ background: t.card, borderColor: t.border, padding: 24 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
              <button onClick={() => setCalMonth(new Date(year, month - 1, 1))} className="hc-btn" style={{ background: "transparent", color: t.text, border: `1px solid ${t.border}`, padding: "7px 14px", fontSize: 16 }}>‹</button>
              <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 20, color: t.text }}>{monthNames[month]} {year}</div>
              <button onClick={() => setCalMonth(new Date(year, month + 1, 1))} className="hc-btn" style={{ background: "transparent", color: t.text, border: `1px solid ${t.border}`, padding: "7px 14px", fontSize: 16 }}>›</button>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 4, marginBottom: 8 }}>
              {dayNames.map(d => <div key={d} style={{ textAlign: "center", fontSize: 12, fontWeight: 700, color: t.sub, padding: "4px 0" }}>{d}</div>)}
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 4 }}>
              {Array(firstDay).fill(null).map((_, i) => <div key={`e${i}`} />)}
              {Array(daysInMonth).fill(null).map((_, i) => {
                const d = i + 1;
                const dayEvents = getEventsForDay(d);
                const isToday = d === 15 && month === 2;
                return (
                  <div key={d} className="cal-day" onClick={() => setSelectedDay(selectedDay === d ? null : d)} style={{ background: selectedDay === d ? "rgba(29,78,216,0.08)" : isToday ? "rgba(29,78,216,0.05)" : "transparent", border: isToday ? `2px solid ${primaryBlue}` : `1px solid ${t.border}` }}>
                    <div style={{ fontSize: 13, fontWeight: isToday ? 800 : 500, color: isToday ? primaryBlue : t.text, marginBottom: 3 }}>{d}</div>
                    {dayEvents.slice(0, 2).map(ev => (
                      <div key={ev.id} className="cal-event-dot" style={{ background: ev.color + "22", color: ev.color }}>{ev.title.slice(0, 10)}…</div>
                    ))}
                    {dayEvents.length > 2 && <div style={{ fontSize: 9, color: t.sub }}>+{dayEvents.length - 2} more</div>}
                  </div>
                );
              })}
            </div>
          </div>
          {/* Selected day events */}
          {selectedDay && getEventsForDay(selectedDay).length > 0 && (
            <div className="hc-card" style={{ background: t.card, borderColor: t.border, padding: 20, marginTop: 16 }}>
              <div style={{ fontWeight: 700, color: t.text, marginBottom: 14 }}>Events on {monthNames[month]} {selectedDay}</div>
              {getEventsForDay(selectedDay).map(ev => (
                <div key={ev.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 0", borderBottom: `1px solid ${t.border}` }}>
                  <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                    <div style={{ width: 10, height: 10, borderRadius: "50%", background: ev.color }} />
                    <div>
                      <div style={{ fontWeight: 600, fontSize: 14, color: t.text }}>{ev.title}</div>
                      <div style={{ fontSize: 12, color: t.sub }}>{ev.category}</div>
                    </div>
                  </div>
                  <button onClick={() => { setRsvpEvents(r => ({ ...r, [ev.id]: !r[ev.id] })); showToast(rsvpEvents[ev.id] ? "RSVP cancelled." : "RSVP confirmed!"); }} className="hc-btn" style={{ padding: "6px 14px", fontSize: 12, background: rsvpEvents[ev.id] ? "#10b981" : "rgba(29,78,216,0.08)", color: rsvpEvents[ev.id] ? "#fff" : primaryBlue }}>
                    {rsvpEvents[ev.id] ? "✓ RSVP'd" : "RSVP"}
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
        {/* Sidebar */}
        <div>
          {/* Legend */}
          <div className="hc-card" style={{ background: t.card, borderColor: t.border, padding: 18, marginBottom: 16 }}>
            <div style={{ fontWeight: 700, color: t.text, fontSize: 14, marginBottom: 12 }}>Categories</div>
            {Object.entries(categoryColors).map(([cat, color]) => (
              <div key={cat} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                <div style={{ width: 12, height: 12, borderRadius: 3, background: color }} />
                <span style={{ fontSize: 13, color: t.text }}>{cat}</span>
              </div>
            ))}
          </div>
          {/* All events list */}
          <div className="hc-card" style={{ background: t.card, borderColor: t.border, padding: 18 }}>
            <div style={{ fontWeight: 700, color: t.text, fontSize: 14, marginBottom: 12 }}>All Events</div>
            {events.map(ev => (
              <div key={ev.id} style={{ padding: "10px 0", borderBottom: `1px solid ${t.border}` }}>
                <div style={{ display: "flex", gap: 8, alignItems: "flex-start" }}>
                  <div style={{ width: 8, height: 8, borderRadius: "50%", background: ev.color, marginTop: 4, flexShrink: 0 }} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13, fontWeight: 600, color: t.text }}>{ev.title}</div>
                    <div style={{ fontSize: 11, color: t.sub }}>{ev.date.slice(5).replace("-", "/")} · {ev.category}</div>
                  </div>
                  <button onClick={() => { setRsvpEvents(r => ({ ...r, [ev.id]: !r[ev.id] })); showToast(rsvpEvents[ev.id] ? "RSVP cancelled." : "RSVP confirmed!"); }} style={{ background: rsvpEvents[ev.id] ? "#10b981" : "transparent", color: rsvpEvents[ev.id] ? "#fff" : primaryBlue, border: `1px solid ${rsvpEvents[ev.id] ? "#10b981" : primaryBlue}`, borderRadius: 8, padding: "3px 8px", fontSize: 11, fontWeight: 600, cursor: "pointer" }}>
                    {rsvpEvents[ev.id] ? "✓" : "RSVP"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── ANNOUNCEMENTS PAGE ───────────────────────────────────────────────────────
function AnnouncementsPage({ t, dark, announcements, setAnnouncements, showToast, primaryBlue, user }) {
  const [filter, setFilter] = useState("All");
  const filters = ["All", "Clubs", "Academic", "Sports", "Placements", "General"];
  const badgeColors = { Auditions: "#ec4899", Event: "#8b5cf6", Elections: "#f59e0b", Placement: "#0891b2", Fest: "#7c3aed", Recruitment: "#10b981", Academic: "#3b82f6", Lecture: "#6366f1" };

  return (
    <div style={{ padding: "24px", maxWidth: 850 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 26, color: t.text }}>Announcements</div>
        {user?.isAdmin && <button onClick={() => showToast("Admin post form coming soon!")} className="hc-btn" style={{ background: primaryBlue, color: "#fff", padding: "10px 18px", fontSize: 14 }}>+ Post Announcement</button>}
      </div>
      {/* Filters */}
      <div style={{ display: "flex", gap: 8, marginBottom: 22, flexWrap: "wrap" }}>
        {filters.map(f => (
          <button key={f} onClick={() => setFilter(f)} className="hc-btn" style={{ padding: "7px 16px", fontSize: 13, background: filter === f ? primaryBlue : "transparent", color: filter === f ? "#fff" : t.sub, border: `1.5px solid ${filter === f ? primaryBlue : t.border}` }}>{f}</button>
        ))}
      </div>
      {announcements.filter(a => filter === "All" || a.category === filter).map(ann => (
        <div key={ann.id} className="hc-card" style={{ background: t.card, borderColor: t.border, padding: 22, marginBottom: 14 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 8, flexWrap: "wrap" }}>
                <Badge text={ann.badge} color={badgeColors[ann.badge] || "#64748b"} />
                {ann.postedBy === "NHCE Admin" && <span style={{ background: "rgba(29,78,216,0.1)", color: primaryBlue, fontSize: 11, fontWeight: 700, padding: "2px 8px", borderRadius: 20 }}>✓ Official</span>}
              </div>
              <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 17, color: t.text, marginBottom: 6 }}>{ann.title}</div>
              <div style={{ fontSize: 13, color: t.sub, lineHeight: 1.6 }}>{ann.desc}</div>
            </div>
            <button onClick={() => { setAnnouncements(prev => prev.map(a => a.id === ann.id ? { ...a, bookmarked: !a.bookmarked } : a)); showToast(ann.bookmarked ? "Bookmark removed." : "Announcement bookmarked!"); }} style={{ background: "transparent", border: "none", cursor: "pointer", fontSize: 20, marginLeft: 12 }}>
              {ann.bookmarked ? "🔖" : "🏷️"}
            </button>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: 12, borderTop: `1px solid ${t.border}` }}>
            <div style={{ fontSize: 12, color: t.sub }}>
              Posted by <span style={{ fontWeight: 600, color: t.text }}>{ann.postedBy}</span> · {ann.date}
            </div>
            <button onClick={() => showToast("You're registered!")} className="hc-btn" style={{ background: "rgba(29,78,216,0.08)", color: primaryBlue, padding: "6px 14px", fontSize: 12 }}>Register →</button>
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── COLLAB / AI MATCH PAGE ───────────────────────────────────────────────────
function CollabPage({ t, dark, showToast, primaryBlue, primaryPurple, hackTeam, setHackTeam, selectedHack, setSelectedHack, setPage, setActiveStudent }) {
  const [hackInput, setHackInput] = useState("");
  const [finding, setFinding] = useState(false);

  const findTeam = () => {
    if (!selectedHack && !hackInput) { showToast("Select a hackathon or enter a theme first!", "error"); return; }
    setFinding(true);
    setTimeout(() => {
      setHackTeam([
        { student: STUDENTS[0], role: "Frontend Dev & Team Lead", reason: "Strong React + Node.js skills, 3rd year CSE" },
        { student: STUDENTS[1], role: "ML Engineer", reason: "TensorFlow expert, working on similar domain" },
        { student: STUDENTS[5], role: "AI Researcher", reason: "PyTorch + Computer Vision — 96 karma score" },
        { student: STUDENTS[3], role: "UI/UX Designer", reason: "Figma skills + design sensibility — great fit" },
      ]);
      setFinding(false);
    }, 1600);
  };

  return (
    <div style={{ padding: "24px", maxWidth: 900 }}>
      <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 26, color: t.text, marginBottom: 6 }}>AI Collab Match</div>
      <div style={{ color: t.sub, fontSize: 14, marginBottom: 24 }}>Find your perfect team using smart skill-based matching across NHCE campus.</div>

      {/* Hackathon Cards */}
      <div style={{ fontWeight: 700, fontSize: 16, color: t.text, marginBottom: 12 }}>Active Hackathons</div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 14, marginBottom: 28 }}>
        {HACKATHONS.map(h => (
          <div key={h.id} className="hc-card" style={{ background: t.card, borderColor: selectedHack === h.id ? primaryBlue : t.border, padding: 20, cursor: "pointer", transition: "all 0.2s" }} onClick={() => setSelectedHack(s => s === h.id ? null : h.id)}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
              <div style={{ fontWeight: 700, fontSize: 14, color: t.text }}>{h.name}</div>
              <Badge text={h.status} color={h.status === "Last Call" ? "#ef4444" : h.status === "Ongoing" ? "#10b981" : "#3b82f6"} />
            </div>
            <div style={{ fontSize: 12, color: t.sub, marginBottom: 10 }}>🎯 {h.theme}</div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: t.sub }}>
              <span>👥 {h.teamSize} members</span>
              <span>⏰ Deadline: {h.deadline}</span>
            </div>
            {selectedHack === h.id && <div style={{ marginTop: 10, padding: "6px 0", borderTop: `1px solid ${primaryBlue}44`, fontSize: 12, color: primaryBlue, fontWeight: 600 }}>✓ Selected for team formation</div>}
          </div>
        ))}
      </div>

      {/* Theme Input */}
      <div className="hc-card" style={{ background: t.card, borderColor: t.border, padding: 24, marginBottom: 24 }}>
        <div style={{ fontWeight: 700, fontSize: 16, color: t.text, marginBottom: 14 }}>🤖 Find My Team</div>
        <div style={{ display: "flex", gap: 12 }}>
          <input className="hc-input" value={hackInput} onChange={e => setHackInput(e.target.value)} placeholder="Enter hackathon theme or problem statement..." style={{ background: t.input, borderColor: t.border, color: t.text, flex: 1 }} />
          <button onClick={findTeam} disabled={finding} className="hc-btn" style={{ background: `linear-gradient(135deg, ${primaryBlue}, ${primaryPurple})`, color: "#fff", padding: "10px 22px", fontSize: 14, whiteSpace: "nowrap", opacity: finding ? 0.7 : 1 }}>
            {finding ? "Finding…" : "Find Team →"}
          </button>
        </div>
        {finding && <div style={{ marginTop: 12, fontSize: 13, color: t.sub }}>🔄 Analyzing skills, interests and availability across 4,200+ NHCE students…</div>}
      </div>

      {/* Suggested Team */}
      {hackTeam && (
        <div className="hc-card" style={{ background: t.card, borderColor: primaryPurple + "44", padding: 24, borderWidth: 2 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
            <div>
              <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 20, color: t.text }}>🌟 Your Suggested Team</div>
              <div style={{ fontSize: 13, color: t.sub, marginTop: 2 }}>Based on complementary skills, interests & availability</div>
            </div>
            <button onClick={() => showToast("Team invites sent to all members!")} className="hc-btn" style={{ background: `linear-gradient(135deg, ${primaryBlue}, ${primaryPurple})`, color: "#fff", padding: "10px 20px", fontSize: 14 }}>📨 Send All Invites</button>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 14 }}>
            {hackTeam.map((member, i) => (
              <div key={i} style={{ background: dark ? "#0f172a" : "#f8fafc", borderRadius: 14, padding: 16, border: `1px solid ${t.border}` }}>
                <div style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 10 }}>
                  <Avatar initials={member.student.avatar} color={member.student.color} size={40} />
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 13, color: t.text, cursor: "pointer" }} onClick={() => { setActiveStudent(member.student.id); setPage("student-profile"); }}>{member.student.name}</div>
                    <div style={{ fontSize: 11, color: t.sub }}>{member.student.dept}</div>
                  </div>
                </div>
                <div style={{ background: primaryPurple + "18", color: primaryPurple, borderRadius: 8, padding: "4px 8px", fontSize: 11, fontWeight: 700, marginBottom: 8 }}>{member.role}</div>
                <div style={{ fontSize: 11, color: t.sub, lineHeight: 1.5, marginBottom: 10 }}>{member.reason}</div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: 12, fontWeight: 700, color: primaryBlue }}>{member.student.match}% match</span>
                  <button onClick={() => showToast(`Invite sent to ${member.student.name}!`)} className="hc-btn" style={{ background: "rgba(29,78,216,0.1)", color: primaryBlue, padding: "5px 10px", fontSize: 11 }}>Invite</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Collab Profiles Grid */}
      <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 20, color: t.text, marginTop: 32, marginBottom: 16 }}>All Students — Collab Match</div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 14 }}>
        {STUDENTS.map(s => (
          <div key={s.id} className="hc-card" style={{ background: t.card, borderColor: t.border, padding: 18, cursor: "pointer" }} onClick={() => { setActiveStudent(s.id); setPage("student-profile"); }}>
            <div style={{ display: "flex", gap: 12, alignItems: "flex-start", marginBottom: 12 }}>
              <Avatar initials={s.avatar} color={s.color} size={44} />
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, fontSize: 14, color: t.text }}>{s.name}</div>
                <div style={{ fontSize: 12, color: t.sub }}>{s.dept} · {s.year}rd Year</div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 18, color: primaryBlue }}>{s.match}%</div>
                <div style={{ fontSize: 10, color: t.sub }}>match</div>
              </div>
            </div>
            <div className="match-bar" style={{ marginBottom: 10 }}>
              <div className="match-fill" style={{ width: `${s.match}%` }} />
            </div>
            <div style={{ fontSize: 12, color: t.sub, fontStyle: "italic", marginBottom: 10 }}>"{s.bio}"</div>
            <div style={{ display: "flex", gap: 4, flexWrap: "wrap", marginBottom: 12 }}>
              {s.skills.slice(0, 3).map(sk => <span key={sk} className="skill-tag" style={{ fontSize: 11 }}>{sk}</span>)}
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <button onClick={e => { e.stopPropagation(); showToast(`Request sent to ${s.name}!`); }} className="hc-btn" style={{ flex: 1, padding: "7px 0", background: "rgba(29,78,216,0.08)", color: primaryBlue, fontSize: 12 }}>+ Connect</button>
              <button onClick={e => { e.stopPropagation(); setActiveStudent(s.id); setPage("student-profile"); }} className="hc-btn" style={{ padding: "7px 12px", background: "transparent", color: t.sub, border: `1px solid ${t.border}`, fontSize: 12 }}>View</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── SPORTS PAGE ──────────────────────────────────────────────────────────────
function SportsPage({ t, dark, sportsSlots, setSportsSlots, showToast, primaryBlue }) {
  const [showBooking, setShowBooking] = useState(false);
  const [bookingForm, setBookingForm] = useState({ sport: "Basketball", venue: "", date: "", time: "", players: 2 });

  const joinSlot = (id) => {
    setSportsSlots(slots => slots.map(s => {
      if (s.id !== id || s.status === "Full") return s;
      const newJoined = s.joined + 1;
      return { ...s, joined: newJoined, status: newJoined >= s.needed ? "Full" : newJoined >= s.needed - 2 ? "Filling Fast" : "Available" };
    }));
    showToast("You've joined the slot! All players will be notified.");
  };

  return (
    <div style={{ padding: "24px", maxWidth: 900 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
        <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 26, color: t.text }}>Find Your Crew 🏏</div>
        <button onClick={() => setShowBooking(b => !b)} className="hc-btn" style={{ background: primaryBlue, color: "#fff", padding: "10px 20px", fontSize: 14 }}>+ Book Slot</button>
      </div>
      <div style={{ color: t.sub, fontSize: 14, marginBottom: 24 }}>Book sports venues on NHCE campus and find players to fill your team.</div>

      {/* Booking Form */}
      {showBooking && (
        <div className="hc-card" style={{ background: t.card, borderColor: primaryBlue + "44", padding: 24, borderWidth: 2, marginBottom: 24 }}>
          <div style={{ fontWeight: 700, fontSize: 16, color: t.text, marginBottom: 16 }}>📅 Book a Slot</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
            {[
              { label: "Sport", type: "select", options: ["Basketball", "Cricket", "Football", "Badminton", "Table Tennis", "Chess"], key: "sport" },
              { label: "Date", type: "date", key: "date" },
              { label: "Time", type: "time", key: "time" },
              { label: "Players Needed", type: "number", key: "players" },
            ].map(field => (
              <div key={field.key}>
                <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: t.sub, marginBottom: 6 }}>{field.label}</label>
                {field.type === "select" ? (
                  <select className="hc-input" value={bookingForm[field.key]} onChange={e => setBookingForm(f => ({ ...f, [field.key]: e.target.value }))} style={{ background: t.input, borderColor: t.border, color: t.text }}>
                    {field.options.map(o => <option key={o}>{o}</option>)}
                  </select>
                ) : (
                  <input type={field.type} className="hc-input" value={bookingForm[field.key]} onChange={e => setBookingForm(f => ({ ...f, [field.key]: e.target.value }))} style={{ background: t.input, borderColor: t.border, color: t.text }} />
                )}
              </div>
            ))}
          </div>
          <div style={{ marginTop: 16, display: "flex", gap: 10 }}>
            <button onClick={() => { setShowBooking(false); showToast("Slot booked successfully! Players will be notified."); }} className="hc-btn" style={{ background: primaryBlue, color: "#fff", padding: "10px 24px", fontSize: 14 }}>Confirm Booking</button>
            <button onClick={() => setShowBooking(false)} className="hc-btn" style={{ background: "transparent", color: t.sub, border: `1px solid ${t.border}`, padding: "10px 18px", fontSize: 14 }}>Cancel</button>
          </div>
        </div>
      )}

      {/* Sports Slots */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: 16 }}>
        {sportsSlots.map(slot => (
          <div key={slot.id} className="slot-card" style={{ background: t.card, borderColor: t.border }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 }}>
              <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                <div style={{ fontSize: 36 }}>{slot.emoji}</div>
                <div>
                  <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 17, color: t.text }}>{slot.sport}</div>
                  <div style={{ fontSize: 13, color: t.sub }}>{slot.venue}</div>
                </div>
              </div>
              <StatusDot status={slot.status} />
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 14 }}>
              <div style={{ background: dark ? "#0f172a" : "#f8fafc", borderRadius: 10, padding: "10px 12px" }}>
                <div style={{ fontSize: 11, color: t.sub, fontWeight: 600 }}>DATE & TIME</div>
                <div style={{ fontSize: 13, fontWeight: 700, color: t.text }}>{slot.date}</div>
                <div style={{ fontSize: 12, color: t.sub }}>{slot.time} · {slot.duration}</div>
              </div>
              <div style={{ background: dark ? "#0f172a" : "#f8fafc", borderRadius: 10, padding: "10px 12px" }}>
                <div style={{ fontSize: 11, color: t.sub, fontWeight: 600 }}>PLAYERS</div>
                <div style={{ fontSize: 20, fontWeight: 800, color: t.text }}>{slot.joined}/{slot.needed}</div>
                <div style={{ fontSize: 11, color: t.sub }}>{slot.needed - slot.joined} spots left</div>
              </div>
            </div>
            {/* Progress bar */}
            <div style={{ height: 6, background: dark ? "#1e293b" : "#e2e8f0", borderRadius: 3, overflow: "hidden", marginBottom: 14 }}>
              <div style={{ width: `${(slot.joined / slot.needed) * 100}%`, height: "100%", borderRadius: 3, background: slot.status === "Full" ? "#22c55e" : slot.status === "Filling Fast" ? "#f59e0b" : "#3b82f6", transition: "width 0.4s" }} />
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontSize: 12, color: t.sub }}>Booked by <strong style={{ color: t.text }}>{slot.bookedBy}</strong></span>
              <button onClick={() => joinSlot(slot.id)} disabled={slot.status === "Full"} className="hc-btn" style={{ background: slot.status === "Full" ? dark ? "#334155" : "#e2e8f0" : primaryBlue, color: slot.status === "Full" ? t.sub : "#fff", padding: "8px 18px", fontSize: 13, cursor: slot.status === "Full" ? "not-allowed" : "pointer" }}>
                {slot.status === "Full" ? "Full" : "Join →"}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── PROFILE PAGE ─────────────────────────────────────────────────────────────
function ProfilePage({ t, dark, user, stealthMode, setStealthMode, showToast, primaryBlue, primaryPurple, setPage, setActiveStudent }) {
  const me = STUDENTS[0];
  const myProjects = PROJECTS.filter(p => p.team.includes(1));

  return (
    <div style={{ padding: "24px", maxWidth: 800 }}>
      {/* Profile Header */}
      <div className="hc-card" style={{ background: t.card, borderColor: t.border, padding: 28, marginBottom: 20 }}>
        <div style={{ display: "flex", gap: 20, alignItems: "flex-start", flexWrap: "wrap" }}>
          <div style={{ position: "relative" }}>
            <Avatar initials={user?.avatar || "AM"} color={user?.color || "#3b82f6"} size={80} />
            <div style={{ position: "absolute", bottom: 0, right: 0, width: 22, height: 22, borderRadius: "50%", background: "#22c55e", border: `2px solid ${t.card}` }} />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 26, color: t.text }}>{user?.name || me.name}</div>
            <div style={{ color: t.sub, fontSize: 15, marginTop: 2 }}>{me.dept} · {me.year}rd Year · NHCE, Bangalore</div>
            <div style={{ marginTop: 8, fontSize: 14, color: t.text, fontStyle: "italic", maxWidth: 500 }}>"{me.bio}"</div>
            <div style={{ marginTop: 12, display: "flex", gap: 6, flexWrap: "wrap" }}>
              {me.skills.map(s => <span key={s} className="skill-tag">{s}</span>)}
            </div>
          </div>
          <button className="hc-btn" onClick={() => showToast("Edit profile coming soon!")} style={{ background: "transparent", color: t.text, border: `1.5px solid ${t.border}`, padding: "9px 18px", fontSize: 14 }}>✏️ Edit Profile</button>
        </div>
        <div style={{ display: "flex", gap: 28, marginTop: 20, paddingTop: 20, borderTop: `1px solid ${t.border}`, flexWrap: "wrap" }}>
          {[["87", "Collab Karma", primaryBlue], ["92%", "Avg Match", primaryPurple], [myProjects.length, "Projects", "#10b981"], ["234", "Connections", "#f59e0b"]].map(([val, label, color]) => (
            <div key={label} style={{ textAlign: "center" }}>
              <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 22, color }}>{val}</div>
              <div style={{ fontSize: 12, color: t.sub }}>{label}</div>
            </div>
          ))}
          <div style={{ marginLeft: "auto", display: "flex", gap: 10, alignItems: "center" }}>
            <a href="#" style={{ fontSize: 13, color: primaryBlue, textDecoration: "none" }}>🔗 GitHub</a>
            <a href="#" style={{ fontSize: 13, color: primaryBlue, textDecoration: "none" }}>🔗 LinkedIn</a>
          </div>
        </div>
      </div>

      {/* Stealth Mode */}
      <div className="hc-card" style={{ background: t.card, borderColor: stealthMode ? "#8b5cf6" : t.border, padding: 20, marginBottom: 20, borderWidth: stealthMode ? 2 : 1 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ fontWeight: 700, fontSize: 15, color: t.text }}>👻 Stealth Mode</div>
            <div style={{ fontSize: 13, color: t.sub, marginTop: 3 }}>{stealthMode ? "You appear as 'Anonymous NHCEian' to others. Browse privately." : "Browse profiles and communities anonymously — your identity stays hidden until mutual interest."}</div>
          </div>
          <button onClick={() => { setStealthMode(m => !m); showToast(!stealthMode ? "Stealth Mode ON — you're anonymous!" : "Stealth Mode OFF — you're visible again."); }} style={{ width: 52, height: 28, borderRadius: 14, border: "none", cursor: "pointer", background: stealthMode ? "#7c3aed" : dark ? "#334155" : "#e2e8f0", position: "relative", transition: "background 0.2s" }}>
            <div style={{ width: 20, height: 20, borderRadius: "50%", background: "#fff", position: "absolute", top: 4, left: stealthMode ? 28 : 4, transition: "left 0.2s", boxShadow: "0 1px 4px rgba(0,0,0,0.2)" }} />
          </button>
        </div>
      </div>

      {/* Projects */}
      <div className="hc-card" style={{ background: t.card, borderColor: t.border, padding: 24, marginBottom: 20 }}>
        <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 18, color: t.text, marginBottom: 16 }}>🛠 My Projects</div>
        {myProjects.map(proj => (
          <div key={proj.id} style={{ padding: "14px 0", borderBottom: `1px solid ${t.border}` }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div style={{ fontWeight: 700, color: t.text, fontSize: 15 }}>{proj.title}</div>
              <Badge text={proj.status} color={proj.status === "Ongoing" ? "#3b82f6" : "#10b981"} />
            </div>
            <div style={{ color: t.sub, fontSize: 13, marginTop: 4, marginBottom: 8 }}>{proj.desc}</div>
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
              {proj.stack.map(s => <span key={s} style={{ background: dark ? "#334155" : "#f1f5f9", color: t.sub, borderRadius: 6, padding: "2px 8px", fontSize: 11, fontWeight: 600 }}>{s}</span>)}
            </div>
          </div>
        ))}
        <button onClick={() => showToast("Add project form coming soon!")} className="hc-btn" style={{ marginTop: 16, background: "rgba(29,78,216,0.08)", color: primaryBlue, padding: "9px 18px", fontSize: 13 }}>+ Add Project</button>
      </div>

      {/* Achievements */}
      <div className="hc-card" style={{ background: t.card, borderColor: t.border, padding: 24 }}>
        <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 18, color: t.text, marginBottom: 16 }}>🏆 Achievements & Certifications</div>
        {[
          { title: "Google Cloud Certified — Associate Cloud Engineer", date: "Jan 2025", desc: "Completed all modules + hands-on labs.", proof: true },
          { title: "Smart India Hackathon — Top 10 Finalist", date: "Dec 2024", desc: "National level competition, Ministry of Education.", proof: false },
          { title: "Coursera Deep Learning Specialization", date: "Nov 2024", desc: "Andrew Ng · 5 courses · 96% final grade.", proof: true },
          { title: "Hackerrank — 5★ Problem Solving", date: "Oct 2024", desc: "Gold badge in data structures and algorithms.", proof: true },
        ].map((ach, i) => (
          <div key={i} style={{ display: "flex", gap: 14, padding: "14px 0", borderBottom: i < 3 ? `1px solid ${t.border}` : "none" }}>
            <div style={{ width: 44, height: 44, borderRadius: 13, background: "rgba(245,158,11,0.12)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, flexShrink: 0 }}>🏅</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 700, color: t.text, fontSize: 14 }}>{ach.title}</div>
              <div style={{ color: t.sub, fontSize: 13, marginTop: 3 }}>{ach.desc}</div>
              <div style={{ marginTop: 6, display: "flex", gap: 12, alignItems: "center" }}>
                <span style={{ fontSize: 12, color: t.sub }}>{ach.date}</span>
                {ach.proof && <a href="#" style={{ fontSize: 12, color: primaryBlue }}>View Certificate →</a>}
              </div>
            </div>
          </div>
        ))}
        <button onClick={() => showToast("Add achievement form coming soon!")} className="hc-btn" style={{ marginTop: 16, background: "rgba(245,158,11,0.1)", color: "#d97706", padding: "9px 18px", fontSize: 13 }}>+ Add Achievement</button>
      </div>
    </div>
  );
}