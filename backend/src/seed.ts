import db from './db';

const colleges = [
  { name:'Indian Institute of Technology Bombay', short_name:'IIT Bombay', city:'Mumbai', state:'Maharashtra', type:'Government', established:1958, rating:4.9, ranking:3, description:'Premier engineering institute known for excellence in research and innovation.', website:'https://www.iitb.ac.in', approved_by:'UGC, AICTE', campus_size:'550 acres', logo_emoji:'🏛️' },
  { name:'Indian Institute of Technology Delhi', short_name:'IIT Delhi', city:'New Delhi', state:'Delhi', type:'Government', established:1961, rating:4.8, ranking:2, description:'Top-ranked engineering institution in India with world-class research facilities.', website:'https://home.iitd.ac.in', approved_by:'UGC, AICTE', campus_size:'320 acres', logo_emoji:'🎓' },
  { name:'Indian Institute of Technology Madras', short_name:'IIT Madras', city:'Chennai', state:'Tamil Nadu', type:'Government', established:1959, rating:4.9, ranking:1, description:'Ranked #1 in India, known for research parks and startup ecosystem.', website:'https://www.iitm.ac.in', approved_by:'UGC, AICTE', campus_size:'617 acres', logo_emoji:'🏛️' },
  { name:'Indian Institute of Technology Kanpur', short_name:'IIT Kanpur', city:'Kanpur', state:'Uttar Pradesh', type:'Government', established:1959, rating:4.7, ranking:4, description:'Excellence in aerospace engineering and computer science.', website:'https://www.iitk.ac.in', approved_by:'UGC, AICTE', campus_size:'1055 acres', logo_emoji:'🎓' },
  { name:'Indian Institute of Technology Kharagpur', short_name:'IIT Kharagpur', city:'Kharagpur', state:'West Bengal', type:'Government', established:1951, rating:4.7, ranking:5, description:'Oldest IIT with the largest campus and diverse departments.', website:'https://www.iitkgp.ac.in', approved_by:'UGC, AICTE', campus_size:'2100 acres', logo_emoji:'🏛️' },
  { name:'Indian Institute of Technology Roorkee', short_name:'IIT Roorkee', city:'Roorkee', state:'Uttarakhand', type:'Government', established:1847, rating:4.6, ranking:6, description:'One of Indias oldest technical institutions with rich heritage.', website:'https://www.iitr.ac.in', approved_by:'UGC, AICTE', campus_size:'365 acres', logo_emoji:'🎓' },
  { name:'Indian Institute of Technology Guwahati', short_name:'IIT Guwahati', city:'Guwahati', state:'Assam', type:'Government', established:1994, rating:4.5, ranking:7, description:'Premier institute in Northeast India on the banks of Brahmaputra.', website:'https://www.iitg.ac.in', approved_by:'UGC, AICTE', campus_size:'700 acres', logo_emoji:'🏛️' },
  { name:'Indian Institute of Technology Hyderabad', short_name:'IIT Hyderabad', city:'Hyderabad', state:'Telangana', type:'Government', established:2008, rating:4.5, ranking:8, description:'Young IIT with strong focus on interdisciplinary research.', website:'https://www.iith.ac.in', approved_by:'UGC, AICTE', campus_size:'576 acres', logo_emoji:'🎓' },
  { name:'NIT Trichy', short_name:'NIT Trichy', city:'Tiruchirappalli', state:'Tamil Nadu', type:'Government', established:1964, rating:4.4, ranking:9, description:'Top-ranked NIT known for strong placements and academics.', website:'https://www.nitt.edu', approved_by:'UGC, AICTE', campus_size:'800 acres', logo_emoji:'🏫' },
  { name:'NIT Warangal', short_name:'NIT Warangal', city:'Warangal', state:'Telangana', type:'Government', established:1959, rating:4.3, ranking:12, description:'Premier NIT with excellent placement record.', website:'https://www.nitw.ac.in', approved_by:'UGC, AICTE', campus_size:'248 acres', logo_emoji:'🏫' },
  { name:'NIT Surathkal', short_name:'NIT Surathkal', city:'Mangalore', state:'Karnataka', type:'Government', established:1960, rating:4.4, ranking:10, description:'Coastal campus with strong industry connections.', website:'https://www.nitk.ac.in', approved_by:'UGC, AICTE', campus_size:'295 acres', logo_emoji:'🏫' },
  { name:'NIT Calicut', short_name:'NIT Calicut', city:'Kozhikode', state:'Kerala', type:'Government', established:1961, rating:4.2, ranking:15, description:'Top NIT in Kerala known for CS and ECE.', website:'https://www.nitc.ac.in', approved_by:'UGC, AICTE', campus_size:'250 acres', logo_emoji:'🏫' },
  { name:'BITS Pilani', short_name:'BITS Pilani', city:'Pilani', state:'Rajasthan', type:'Deemed', established:1964, rating:4.6, ranking:11, description:'Premier private university with practice school system and strong alumni.', website:'https://www.bits-pilani.ac.in', approved_by:'UGC', campus_size:'328 acres', logo_emoji:'⭐' },
  { name:'VIT Vellore', short_name:'VIT Vellore', city:'Vellore', state:'Tamil Nadu', type:'Deemed', established:1984, rating:4.2, ranking:13, description:'Top private university with excellent infrastructure and global tie-ups.', website:'https://vit.ac.in', approved_by:'UGC, NAAC A++', campus_size:'360 acres', logo_emoji:'⭐' },
  { name:'SRM Institute of Science and Technology', short_name:'SRM Chennai', city:'Chennai', state:'Tamil Nadu', type:'Deemed', established:1985, rating:4.0, ranking:19, description:'Leading private university with multiple campuses.', website:'https://www.srmist.edu.in', approved_by:'UGC, NAAC A++', campus_size:'250 acres', logo_emoji:'⭐' },
  { name:'Manipal Institute of Technology', short_name:'MIT Manipal', city:'Manipal', state:'Karnataka', type:'Deemed', established:1957, rating:4.3, ranking:14, description:'Prestigious institution known for medical and engineering excellence.', website:'https://manipal.edu', approved_by:'UGC, NAAC A++', campus_size:'600 acres', logo_emoji:'⭐' },
  { name:'IIIT Hyderabad', short_name:'IIIT Hyderabad', city:'Hyderabad', state:'Telangana', type:'Deemed', established:1998, rating:4.6, ranking:16, description:'Research-driven institute specializing in IT and CS.', website:'https://www.iiit.ac.in', approved_by:'UGC', campus_size:'66 acres', logo_emoji:'💻' },
  { name:'Delhi Technological University', short_name:'DTU Delhi', city:'New Delhi', state:'Delhi', type:'Government', established:1941, rating:4.3, ranking:18, description:'Premier state technical university formerly known as DCE.', website:'http://dtu.ac.in', approved_by:'UGC, AICTE', campus_size:'164 acres', logo_emoji:'🏛️' },
  { name:'Jadavpur University', short_name:'Jadavpur Univ', city:'Kolkata', state:'West Bengal', type:'Government', established:1955, rating:4.4, ranking:17, description:'Prestigious state university known for engineering excellence.', website:'http://www.jaduniv.edu.in', approved_by:'UGC, NAAC', campus_size:'100 acres', logo_emoji:'🏛️' },
  { name:'Anna University', short_name:'Anna Univ', city:'Chennai', state:'Tamil Nadu', type:'Government', established:1978, rating:4.1, ranking:20, description:'Major technical university affiliated to many engineering colleges.', website:'https://www.annauniv.edu', approved_by:'UGC, AICTE', campus_size:'100 acres', logo_emoji:'🏛️' },
  { name:'Thapar Institute of Engineering', short_name:'Thapar Univ', city:'Patiala', state:'Punjab', type:'Deemed', established:1956, rating:4.1, ranking:22, description:'Top engineering institute in North India.', website:'https://www.thapar.edu', approved_by:'UGC', campus_size:'250 acres', logo_emoji:'⭐' },
  { name:'PSG College of Technology', short_name:'PSG Tech', city:'Coimbatore', state:'Tamil Nadu', type:'Autonomous', established:1951, rating:4.0, ranking:24, description:'One of the foremost institutions of South India.', website:'https://www.psgtech.edu', approved_by:'AICTE, NAAC A+', campus_size:'45 acres', logo_emoji:'🏫' },
  { name:'RVCE Bangalore', short_name:'RVCE', city:'Bangalore', state:'Karnataka', type:'Autonomous', established:1963, rating:4.0, ranking:25, description:'Top autonomous engineering college in Bangalore.', website:'https://rvce.edu.in', approved_by:'AICTE, NAAC A+', campus_size:'51 acres', logo_emoji:'🏫' },
  { name:'IIT BHU Varanasi', short_name:'IIT BHU', city:'Varanasi', state:'Uttar Pradesh', type:'Government', established:1919, rating:4.5, ranking:9, description:'Historic institute within Banaras Hindu University campus.', website:'https://iitbhu.ac.in', approved_by:'UGC, AICTE', campus_size:'1300 acres', logo_emoji:'🏛️' },
  { name:'NIT Rourkela', short_name:'NIT Rourkela', city:'Rourkela', state:'Odisha', type:'Government', established:1961, rating:4.2, ranking:21, description:'Top NIT in Eastern India with modern facilities.', website:'https://www.nitrkl.ac.in', approved_by:'UGC, AICTE', campus_size:'640 acres', logo_emoji:'🏫' },
  { name:'IIIT Allahabad', short_name:'IIIT Allahabad', city:'Prayagraj', state:'Uttar Pradesh', type:'Deemed', established:1999, rating:4.3, ranking:23, description:'Premier IIIT focused on IT education and research.', website:'https://www.iiita.ac.in', approved_by:'UGC', campus_size:'100 acres', logo_emoji:'💻' },
  { name:'IIIT Bangalore', short_name:'IIIT Bangalore', city:'Bangalore', state:'Karnataka', type:'Deemed', established:1999, rating:4.4, ranking:26, description:'Top IIIT in tech hub Bangalore.', website:'https://www.iiitb.ac.in', approved_by:'UGC', campus_size:'18 acres', logo_emoji:'💻' },
  { name:'College of Engineering Pune', short_name:'COEP Pune', city:'Pune', state:'Maharashtra', type:'Government', established:1854, rating:4.2, ranking:27, description:'One of the oldest engineering colleges in Asia.', website:'https://www.coep.org.in', approved_by:'AICTE, UGC', campus_size:'25 acres', logo_emoji:'🏛️' },
  { name:'Amity University', short_name:'Amity Noida', city:'Noida', state:'Uttar Pradesh', type:'Private', established:2005, rating:3.6, ranking:35, description:'Large private university with diverse programs.', website:'https://www.amity.edu', approved_by:'UGC, NAAC A+', campus_size:'1000 acres', logo_emoji:'⭐' },
  { name:'LPU Jalandhar', short_name:'LPU', city:'Jalandhar', state:'Punjab', type:'Private', established:2005, rating:3.5, ranking:40, description:'Largest single-campus university in India.', website:'https://www.lpu.in', approved_by:'UGC, NAAC', campus_size:'600 acres', logo_emoji:'⭐' },
];

const courseSets: Record<string, {name:string,duration:string,fees:number,seats:number,degree:string,specialization:string}[]> = {
  iit: [
    {name:'Computer Science & Engineering',duration:'4 years',fees:800000,seats:120,degree:'B.Tech',specialization:'CSE'},
    {name:'Electrical Engineering',duration:'4 years',fees:800000,seats:100,degree:'B.Tech',specialization:'EE'},
    {name:'Mechanical Engineering',duration:'4 years',fees:800000,seats:100,degree:'B.Tech',specialization:'ME'},
    {name:'Civil Engineering',duration:'4 years',fees:800000,seats:80,degree:'B.Tech',specialization:'CE'},
    {name:'Chemical Engineering',duration:'4 years',fees:800000,seats:60,degree:'B.Tech',specialization:'CH'},
    {name:'M.Tech Computer Science',duration:'2 years',fees:400000,seats:50,degree:'M.Tech',specialization:'CSE'},
    {name:'MBA',duration:'2 years',fees:1000000,seats:60,degree:'MBA',specialization:'Management'},
  ],
  nit: [
    {name:'Computer Science & Engineering',duration:'4 years',fees:550000,seats:150,degree:'B.Tech',specialization:'CSE'},
    {name:'Electronics & Communication',duration:'4 years',fees:550000,seats:120,degree:'B.Tech',specialization:'ECE'},
    {name:'Mechanical Engineering',duration:'4 years',fees:550000,seats:120,degree:'B.Tech',specialization:'ME'},
    {name:'Electrical Engineering',duration:'4 years',fees:550000,seats:90,degree:'B.Tech',specialization:'EE'},
    {name:'M.Tech Computer Science',duration:'2 years',fees:300000,seats:40,degree:'M.Tech',specialization:'CSE'},
  ],
  private: [
    {name:'Computer Science & Engineering',duration:'4 years',fees:1600000,seats:200,degree:'B.Tech',specialization:'CSE'},
    {name:'Electronics & Communication',duration:'4 years',fees:1400000,seats:150,degree:'B.Tech',specialization:'ECE'},
    {name:'Mechanical Engineering',duration:'4 years',fees:1300000,seats:120,degree:'B.Tech',specialization:'ME'},
    {name:'Information Technology',duration:'4 years',fees:1500000,seats:100,degree:'B.Tech',specialization:'IT'},
    {name:'MBA',duration:'2 years',fees:2000000,seats:80,degree:'MBA',specialization:'Management'},
  ],
  bits: [
    {name:'Computer Science',duration:'4 years',fees:2000000,seats:100,degree:'B.E.',specialization:'CSE'},
    {name:'Electronics & Instrumentation',duration:'4 years',fees:2000000,seats:80,degree:'B.E.',specialization:'EI'},
    {name:'Mechanical Engineering',duration:'4 years',fees:2000000,seats:80,degree:'B.E.',specialization:'ME'},
    {name:'Chemical Engineering',duration:'4 years',fees:2000000,seats:60,degree:'B.E.',specialization:'CH'},
    {name:'M.E. Software Systems',duration:'2 years',fees:1200000,seats:40,degree:'M.E.',specialization:'SS'},
  ],
};

function getCourseType(shortName: string): string {
  if (shortName.includes('IIT')) return 'iit';
  if (shortName.includes('NIT')) return 'nit';
  if (shortName.includes('BITS')) return 'bits';
  return 'private';
}

const recruiters = ['Google','Microsoft','Amazon','Meta','Apple','Goldman Sachs','JP Morgan','Flipkart','Walmart','Adobe','Oracle','Samsung','Intel','Cisco','TCS','Infosys','Wipro','Deloitte','McKinsey','BCG'];

const reviewTemplates = [
  {title:'Great college experience',pros:'Excellent faculty, great campus',cons:'Hostel food could improve',comment:'Had an amazing 4 years here. The faculty is supportive and placements are excellent.'},
  {title:'Good academics, average infra',pros:'Strong academics, good peers',cons:'Infrastructure needs upgrade',comment:'Academics are top-notch but infrastructure needs some work.'},
  {title:'Wonderful campus life',pros:'Beautiful campus, active clubs',cons:'City is a bit remote',comment:'The campus life is vibrant with many cultural and tech fests.'},
  {title:'Placement powerhouse',pros:'Amazing placements, strong alumni',cons:'High pressure environment',comment:'If you want great placements, this is the place to be.'},
  {title:'Decent overall experience',pros:'Good exposure, decent labs',cons:'More industry interaction needed',comment:'A solid institution that gives you good fundamentals.'},
];
const names = ['Rahul S.','Priya M.','Arjun K.','Sneha R.','Vikram T.','Ananya D.','Rohan P.','Meera G.','Karthik V.','Divya N.'];

function seed() {
  console.log('🌱 Seeding database...');

  // Clear existing data
  db.exec('DELETE FROM cutoffs; DELETE FROM reviews; DELETE FROM placements; DELETE FROM courses; DELETE FROM colleges;');

  const insertCollege = db.prepare(`INSERT INTO colleges (name,short_name,city,state,type,established,rating,ranking,description,website,approved_by,campus_size,logo_emoji) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?)`);
  const insertCourse = db.prepare(`INSERT INTO courses (college_id,name,duration,fees,seats,degree,specialization) VALUES (?,?,?,?,?,?,?)`);
  const insertPlacement = db.prepare(`INSERT INTO placements (college_id,year,avg_package,highest_package,median_package,placement_pct,top_recruiters,students_placed) VALUES (?,?,?,?,?,?,?,?)`);
  const insertReview = db.prepare(`INSERT INTO reviews (college_id,user_name,rating,title,pros,cons,comment) VALUES (?,?,?,?,?,?,?)`);
  const insertCutoff = db.prepare(`INSERT INTO cutoffs (college_id,exam,category,min_rank,max_rank,course,year) VALUES (?,?,?,?,?,?,?)`);

  const transaction = db.transaction(() => {
    for (const c of colleges) {
      const result = insertCollege.run(c.name,c.short_name,c.city,c.state,c.type,c.established,c.rating,c.ranking,c.description,c.website,c.approved_by,c.campus_size,c.logo_emoji);
      const cid = result.lastInsertRowid as number;

      // Courses
      const courseType = getCourseType(c.short_name);
      const courses = courseSets[courseType] || courseSets.private;
      const feeMultiplier = courseType === 'iit' ? 1 : courseType === 'nit' ? 1 : courseType === 'bits' ? 1 : 1;
      for (const cr of courses) {
        insertCourse.run(cid, cr.name, cr.duration, cr.fees * feeMultiplier, cr.seats, cr.degree, cr.specialization);
      }

      // Placements (2022-2024)
      for (const year of [2022,2023,2024]) {
        const baseAvg = c.rating >= 4.5 ? 18 + Math.random()*10 : c.rating >= 4.0 ? 10 + Math.random()*8 : 5 + Math.random()*5;
        const avg = Math.round(baseAvg * 10) / 10;
        const highest = Math.round((avg * (2.5 + Math.random()*3)) * 10) / 10;
        const median = Math.round((avg * 0.75) * 10) / 10;
        const pct = c.rating >= 4.5 ? 85 + Math.random()*15 : c.rating >= 4.0 ? 75 + Math.random()*15 : 60 + Math.random()*20;
        const numRecruiters = 5 + Math.floor(Math.random() * 8);
        const shuffled = [...recruiters].sort(() => Math.random() - 0.5).slice(0, numRecruiters);
        insertPlacement.run(cid, year, avg, highest, median, Math.round(pct*10)/10, JSON.stringify(shuffled), Math.floor(pct * 3));
      }

      // Reviews (2-4 per college)
      const numReviews = 2 + Math.floor(Math.random() * 3);
      for (let r = 0; r < numReviews; r++) {
        const tmpl = reviewTemplates[r % reviewTemplates.length];
        const rating = Math.max(3, Math.min(5, Math.round(c.rating + (Math.random() - 0.5))));
        insertReview.run(cid, names[r % names.length], rating, tmpl.title, tmpl.pros, tmpl.cons, tmpl.comment);
      }

      // Cutoffs for JEE Main / JEE Advanced
      if (c.short_name.includes('IIT')) {
        const baseRank = (c.ranking || 10) * 80;
        insertCutoff.run(cid, 'JEE Advanced', 'General', 1, baseRank, 'CSE', 2024);
        insertCutoff.run(cid, 'JEE Advanced', 'General', baseRank, baseRank + 500, 'ECE', 2024);
        insertCutoff.run(cid, 'JEE Advanced', 'General', baseRank + 500, baseRank + 1500, 'ME', 2024);
        insertCutoff.run(cid, 'JEE Advanced', 'OBC', 1, baseRank + 300, 'CSE', 2024);
        insertCutoff.run(cid, 'JEE Advanced', 'SC', 1, baseRank + 800, 'CSE', 2024);
      } else if (c.short_name.includes('NIT')) {
        const baseRank = (c.ranking || 15) * 400;
        insertCutoff.run(cid, 'JEE Main', 'General', 1, baseRank, 'CSE', 2024);
        insertCutoff.run(cid, 'JEE Main', 'General', baseRank, baseRank + 3000, 'ECE', 2024);
        insertCutoff.run(cid, 'JEE Main', 'General', baseRank + 3000, baseRank + 8000, 'ME', 2024);
        insertCutoff.run(cid, 'JEE Main', 'OBC', 1, baseRank + 2000, 'CSE', 2024);
      } else {
        const baseRank = (c.ranking || 30) * 800;
        insertCutoff.run(cid, 'JEE Main', 'General', 1, baseRank, 'CSE', 2024);
        insertCutoff.run(cid, 'JEE Main', 'General', baseRank, baseRank + 10000, 'ECE', 2024);
      }
    }
  });

  transaction();
  const count = (db.prepare('SELECT COUNT(*) as c FROM colleges').get() as any).c;
  console.log(`✅ Seeded ${count} colleges with courses, placements, reviews, and cutoffs!`);
}

seed();
