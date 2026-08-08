import bcrypt from 'bcryptjs';
import { pool, initSchema } from './db';

async function seed() {
  console.log('🌱 Seeding VTILTC database...');
  await initSchema();

  // --- Admin user ---
  const email = 'admin@vtiltc.org';
  const { rows: existing } = await pool.query('SELECT id FROM users WHERE email = $1', [email]);
  if (existing.length === 0) {
    const hash = await bcrypt.hash('Admin@123', 10);
    await pool.query(
      `INSERT INTO users (name, email, password_hash, role) VALUES ($1, $2, $3, 'super_admin')`,
      ['VTILTC Administrator', email, hash]
    );
    console.log('✅ Admin user created: admin@vtiltc.org / Admin@123');
  } else {
    console.log('ℹ️ Admin user already exists.');
  }

  // --- Programmes ---
  const programmes = [
    { title: 'Artificial Intelligence', slug: 'artificial-intelligence', category: 'Technology', icon: '🤖', description: 'Master AI fundamentals, machine learning, and neural networks to build intelligent systems.', duration: '14 weeks', featured: true, requirements: ['Basic computer literacy', 'Interest in programming', 'Grade 11 Mathematics'], outcomes: ['Build ML models', 'Understand neural networks', 'Deploy AI solutions'], careers: ['AI Engineer', 'ML Engineer', 'Data Scientist'] },
    { title: 'Graphic Design', slug: 'graphic-design', category: 'Creative', icon: '🎨', description: 'Learn professional design tools and principles to create stunning visual content.', duration: '10 weeks', featured: true, requirements: ['Basic computer skills', 'Creative interest'], outcomes: ['Master design tools', 'Create brand identities', 'Build portfolios'], careers: ['Graphic Designer', 'UI/UX Designer', 'Brand Designer'] },
    { title: 'Cloud Computing', slug: 'cloud-computing', category: 'Technology', icon: '☁️', description: 'Understand cloud architecture, deployment, and management on AWS, Azure, and GCP.', duration: '12 weeks', featured: false, requirements: ['Networking basics', 'IT fundamentals'], outcomes: ['Deploy cloud resources', 'Manage cloud security', 'Optimize costs'], careers: ['Cloud Engineer', 'DevOps Engineer', 'Solutions Architect'] },
    { title: 'Cybersecurity', slug: 'cybersecurity', category: 'Security', icon: '🛡️', description: 'Protect systems and networks from cyber threats with defensive security techniques.', duration: '12 weeks', featured: true, requirements: ['Networking basics', 'IT fundamentals'], outcomes: ['Threat detection', 'Incident response', 'Security auditing'], careers: ['Security Analyst', 'Cybersecurity Engineer', 'SOC Analyst'] },
    { title: 'Penetration Testing', slug: 'penetration-testing', category: 'Security', icon: '🔓', description: 'Learn ethical hacking and offensive security to identify and fix vulnerabilities.', duration: '14 weeks', featured: false, requirements: ['Linux basics', 'Networking knowledge', 'Programming basics'], outcomes: ['Conduct pentests', 'Use Metasploit', 'Write security reports'], careers: ['Penetration Tester', 'Ethical Hacker', 'Red Team Specialist'] },
    { title: 'Digital Marketing', slug: 'digital-marketing', category: 'Business', icon: '📈', description: 'Grow brands online with SEO, social media, content, and paid advertising strategies.', duration: '8 weeks', featured: true, requirements: ['Basic computer skills', 'Interest in marketing'], outcomes: ['Run ad campaigns', 'Optimize SEO', 'Analyze metrics'], careers: ['Digital Marketer', 'SEO Specialist', 'Social Media Manager'] },
    { title: 'Web Development', slug: 'web-development', category: 'Technology', icon: '🌐', description: 'Build modern, responsive websites and web applications from scratch.', duration: '16 weeks', featured: true, requirements: ['Basic computer skills', 'Logical thinking'], outcomes: ['Build responsive sites', 'Use modern frameworks', 'Deploy applications'], careers: ['Web Developer', 'Frontend Developer', 'Full Stack Developer'] },
    { title: 'Software Engineering', slug: 'software-engineering', category: 'Technology', icon: '💻', description: 'Learn full software development lifecycle, from design to deployment and maintenance.', duration: '20 weeks', featured: false, requirements: ['Programming basics', 'Problem-solving skills'], outcomes: ['Design systems', 'Write clean code', 'Manage projects'], careers: ['Software Engineer', 'Backend Developer', 'Tech Lead'] },
    { title: 'Computer Networking', slug: 'computer-networking', category: 'Technology', icon: '🔌', description: 'Design, configure, and troubleshoot computer networks for organizations.', duration: '12 weeks', featured: false, requirements: ['IT fundamentals', 'Logical thinking'], outcomes: ['Configure routers', 'Troubleshoot networks', 'Set up security'], careers: ['Network Engineer', 'Network Administrator', 'IT Support'] },
    { title: 'Data Analysis', slug: 'data-analysis', category: 'Technology', icon: '📊', description: 'Turn raw data into actionable insights using analysis and visualization tools.', duration: '10 weeks', featured: true, requirements: ['Excel basics', 'Analytical mindset'], outcomes: ['Clean datasets', 'Build dashboards', 'Present insights'], careers: ['Data Analyst', 'Business Analyst', 'BI Specialist'] },
    { title: 'Office Productivity', slug: 'office-productivity', category: 'Business', icon: '📋', description: 'Master Microsoft Office tools and productivity software for the modern workplace.', duration: '6 weeks', featured: false, requirements: ['Basic computer skills'], outcomes: ['Use MS Office suite', 'Create documents', 'Manage spreadsheets'], careers: ['Office Assistant', 'Administrative Role', 'Assistant Manager'] },
    { title: 'Entrepreneurship', slug: 'entrepreneurship', category: 'Business', icon: '🚀', description: 'Develop the skills to launch and grow a successful business venture.', duration: '8 weeks', featured: true, requirements: ['Business interest', 'Commitment'], outcomes: ['Write business plans', 'Manage finances', 'Market products'], careers: ['Entrepreneur', 'Startup Founder', 'Business Owner'] }
  ];
  for (const p of programmes) {
    await pool.query(
      `INSERT INTO programmes (title, slug, category, icon, description, duration, requirements, outcomes, careers, featured)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)
       ON CONFLICT (slug) DO NOTHING`,
      [p.title, p.slug, p.category, p.icon, p.description, p.duration, p.requirements, p.outcomes, p.careers, p.featured]
    );
  }
  console.log('✅ Programmes seeded.');

  // --- Certifications ---
  const certs = [
    { title: 'Microsoft Azure Fundamentals', provider: 'Microsoft', icon: '☁️', category: 'Cloud', description: 'Validate foundational cloud concepts and Azure services.', duration: '6 weeks', featured: true },
    { title: 'Cisco CCNA', provider: 'Cisco', icon: '🌐', category: 'Networking', description: 'Certified Network Associate - networking fundamentals and security.', duration: '12 weeks', featured: true },
    { title: 'AWS Certified Cloud Practitioner', provider: 'AWS', icon: '☁️', category: 'Cloud', description: 'Entry-level cloud certification covering AWS concepts.', duration: '6 weeks', featured: true },
    { title: 'Google Professional Cloud Architect', provider: 'Google', icon: '📊', category: 'Cloud', description: 'Design and manage robust cloud solutions on Google Cloud.', duration: '16 weeks', featured: false },
    { title: 'Adobe Certified Professional', provider: 'Adobe', icon: '🎨', category: 'Creative', description: 'Validate skills in Adobe Creative Cloud applications.', duration: '8 weeks', featured: false },
    { title: 'CompTIA Security+', provider: 'CompTIA', icon: '🛡️', category: 'Security', description: 'Baseline cybersecurity skills for entry-level security roles.', duration: '10 weeks', featured: true },
    { title: 'CompTIA Network+', provider: 'CompTIA', icon: '🔌', category: 'Networking', description: 'Networking concepts, infrastructure, and troubleshooting.', duration: '10 weeks', featured: false },
    { title: 'Google Data Analytics', provider: 'Google', icon: '📊', category: 'Data', description: 'Professional data analytics certificate with hands-on projects.', duration: '16 weeks', featured: true }
  ];
  for (const c of certs) {
    await pool.query(
      `INSERT INTO certifications (title, provider, icon, category, description, duration, featured)
       VALUES ($1,$2,$3,$4,$5,$6,$7)`,
      [c.title, c.provider, c.icon, c.category, c.description, c.duration, c.featured]
    );
  }
  console.log('✅ Certifications seeded.');

  // --- News ---
  const news = [
    { title: 'VTILTC Launches New AI & Cloud Computing Programs', slug: 'new-ai-cloud-programs', excerpt: 'We are expanding our curriculum to meet the growing demand for AI and cloud professionals across Africa.', content: 'VTILTC is proud to announce the launch of new training programs in Artificial Intelligence and Cloud Computing, designed to prepare learners for the fastest-growing careers in technology.' },
    { title: 'Partnership with Global Certification Bodies', slug: 'certification-partnerships', excerpt: 'New partnerships bring internationally recognized certifications directly to Bamenda.', content: 'Through strategic partnerships with Microsoft, Cisco, AWS, Google, Adobe, and CompTIA, VTILTC now offers world-class certification pathways without requiring travel.' },
    { title: '2025 Scholarship Program Now Open', slug: 'scholarship-2025', excerpt: 'Apply for full and partial scholarships for the 2025 academic year.', content: 'VTILTC is offering scholarships to deserving students. Applications are open now. Don\'t miss this opportunity to transform your future.' }
  ];
  for (const n of news) {
    await pool.query(
      `INSERT INTO news (title, slug, excerpt, content, published) VALUES ($1,$2,$3,$4,TRUE)
       ON CONFLICT (slug) DO NOTHING`,
      [n.title, n.slug, n.excerpt, n.content]
    );
  }
  console.log('✅ News seeded.');

  // --- Events ---
  const events = [
    { title: 'Open House & Campus Tour', description: 'Explore our facilities, meet instructors, and learn about our programs.', event_date: new Date(Date.now() + 20 * 86400000).toISOString(), location: 'VTILTC Campus, Bamenda' },
    { title: 'Cyber Security Awareness Workshop', description: 'A free workshop on protecting yourself online and cybersecurity career paths.', event_date: new Date(Date.now() + 45 * 86400000).toISOString(), location: 'VTILTC Training Hall' },
    { title: 'Tech Career Fair 2025', description: 'Meet employers and explore internship and job opportunities.', event_date: new Date(Date.now() + 70 * 86400000).toISOString(), location: 'VTILTC Campus' }
  ];
  for (const e of events) {
    await pool.query(
      `INSERT INTO events (title, description, event_date, location) VALUES ($1,$2,$3,$4)`,
      [e.title, e.description, e.event_date, e.location]
    );
  }
  console.log('✅ Events seeded.');

  // --- Testimonials ---
  const testimonials = [
    { name: 'Emmanuel N.', role: 'Software Engineering Graduate', content: 'VTILTC transformed my career. The hands-on training and industry-recognized certifications helped me land my dream job as a developer.', rating: 5 },
    { name: 'Clarisse F.', role: 'TOEFL Candidate', content: 'The IELTS and TOEFL preparation courses were excellent. I scored high on my first attempt thanks to the dedicated instructors.', rating: 5 },
    { name: 'Samuel T.', role: 'Cybersecurity Student', content: 'The professional testing center and expert guidance made all the difference. I passed my CompTIA Security+ exam with confidence.', rating: 4 }
  ];
  for (const t of testimonials) {
    await pool.query(
      `INSERT INTO testimonials (name, role, content, rating) VALUES ($1,$2,$3,$4)`,
      [t.name, t.role, t.content, t.rating]
    );
  }
  console.log('✅ Testimonials seeded.');

  // --- Partners ---
  const partners = [
    { name: 'Ministry of Higher Education', type: 'Government', url: '#' },
    { name: 'Microsoft Learn', type: 'Technology', url: '#' },
    { name: 'Cisco Networking Academy', type: 'Technology', url: '#' },
    { name: 'AWS Training', type: 'Technology', url: '#' },
    { name: 'Google for Education', type: 'Technology', url: '#' },
    { name: 'Open Knowledge International', type: 'NGO', url: '#' }
  ];
  for (const p of partners) {
    await pool.query(`INSERT INTO partners (name, type, url) VALUES ($1,$2,$3)`, [p.name, p.type, p.url]);
  }
  console.log('✅ Partners seeded.');

  // --- FAQs ---
  const faqs = [
    { question: 'What programs does VTILTC offer?', answer: 'We offer vocational training in AI, Cloud Computing, Cybersecurity, Web Development, Data Analysis, Digital Marketing, and more, plus professional certifications and testing services.', category: 'programs' },
    { question: 'Are your certificates recognized internationally?', answer: 'Yes. Our professional certifications are issued by globally recognized bodies including Microsoft, Cisco, AWS, Google, Adobe, and CompTIA.', category: 'general' },
    { question: 'Do you offer English proficiency testing?', answer: 'Yes, we are an authorized testing center for TOEFL and IELTS, with comprehensive preparation courses.', category: 'testing' },
    { question: 'What are the admission requirements?', answer: 'Requirements vary by program but generally include basic computer literacy and a valid ID. Some programs may require prior knowledge.', category: 'admissions' }
  ];
  for (const f of faqs) {
    await pool.query(`INSERT INTO faqs (question, answer, category) VALUES ($1,$2,$3)`, [f.question, f.answer, f.category]);
  }
  console.log('✅ FAQs seeded.');

  // --- SEO defaults ---
  await pool.query(
    `INSERT INTO seo (page, meta_title, meta_description, keywords)
     VALUES ('home', 'VTILTC - Vocational Training Institute | Bamenda, Cameroon',
             'Government-authorized vocational training, professional certification and computer-based testing centre in Bamenda, Cameroon.',
             'vocational training, certification, testing centre, Bamenda, Cameroon, VTILTC')
     ON CONFLICT (page) DO NOTHING`
  );
  console.log('✅ SEO defaults seeded.');

  console.log('🎉 Seeding complete!');
  await pool.end();
}

seed().catch((err) => {
  console.error('❌ Seeding failed:', err);
  process.exit(1);
});
