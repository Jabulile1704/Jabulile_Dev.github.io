/* ---------- EDIT YOUR CONTENT HERE ----------
   kind: 'phone' or 'laptop'. screens: [caption, image]. note: optional label shown on the viewer.
   To add real screenshots, save them in img/ and list them in screens. */
const GH = 'https://github.com/Jabulile1704/';
const S = (p, ...n) => n.map((c, i) => [c, `img/${p}-${i + 1}.webp`]);
const REPOS = [
{ name: 'Zaka-Android', kind: 'phone', color: '#23a45c', ink: '#ffffff', short: 'Kotlin / Compose', status: 'Live on Google Play', tag: 'My iPhone expense tracker, rebuilt natively for Android.',
  text: 'Everything stays on the phone: no account, no network and no internet permission. The business logic sits in a plain Kotlin module that is tested without a device.',
  pts: ['Tag a release and GitHub Actions builds a signed, shrunk bundle; signing secrets never touch the repo', 'Backup and restore validated in full, then applied in one Room transaction', 'Biometric app lock, and money screens kept out of screenshots'],
  tech: ['Kotlin', 'Jetpack Compose', 'Room', 'Coroutines', 'CameraX', 'GitHub Actions'], link: ['Google Play', 'https://play.google.com/store/apps/details?id=com.jabulile.zaka'],
  screens: [['Expenses', 'img/zaka-expenses.webp'], ['Insights', 'img/zaka-insights.webp'], ['Budgets', 'img/zaka-budgets.webp'], ['Cards', 'img/zaka-cards.webp'], ['New expense', 'img/zaka-add.webp'], ['Card at the till', 'img/zaka-card-at-till.webp'], ['Dark mode', 'img/zaka-expenses-dark.webp']] },
{ name: 'Yetsa', kind: 'phone', color: '#f3eff4', ink: '#17131a', short: 'Swift / SwiftUI', status: 'Shipped, on-device only', tag: 'A planner that knows whether the day can fit the task.',
  text: 'Sesotho for “to do”. A day is not an empty list but a fixed scaffold with a few free windows in it. Set your week once and every window says what it can hold.',
  pts: ['A day planner pours each due task into a window that will take it', 'Recurrence that keeps its rhythm: date anchors, weekly quotas, or days since you last did it', 'Alarms that sound through silent mode and Focus'],
  tech: ['Swift', 'SwiftUI', 'SwiftData', 'AlarmKit', 'GitHub Actions'], screens: [['Screenshots coming soon', 'img/soon-yetsa.webp']] },
{ name: 'Mashibini-Prayer', kind: 'phone', color: '#f7c531', ink: '#17131a', short: 'Flutter / Firebase', status: 'Released on GitHub', tag: 'Whose week it is to lead family prayer.',
  text: 'Holds the rota my family already keeps, so nobody has to remember whose turn it is. It is also a full SDLC run in the open, with a charter, a board and daily logs.',
  pts: ['The rota is pure Dart with no I/O, so the part that must be right is tested without a device', 'The pipeline blocks known vulnerabilities and checks the security rules', 'The journal never leaves the phone it was written on'],
  tech: ['Flutter', 'Dart', 'Firebase', 'GitHub Actions'], screens: [['This week', 'img/prayer-this-week.webp'], ['Weeks ahead', 'img/prayer-ahead.webp'], ['Family', 'img/prayer-family.webp'], ['Journal', 'img/prayer-journal.webp']] },
{ name: 'Fresh_Fadez', kind: 'phone', color: '#2a252d', glow: '#b9c3d6', ink: '#ffffff', short: 'Flutter / Node.js', status: 'In build for a salon client', tag: 'Salon booking where a double booking can’t happen.',
  text: 'Pick a service, choose a stylist, see the chair’s real free slots and book in about thirty seconds. A Flutter client on a TypeScript API over PostgreSQL.',
  pts: ['Double booking is blocked by a PostgreSQL exclusion constraint', 'A test fires eight bookings at one slot and expects exactly one to win', 'Rotating refresh tokens, with passwords hashed by Argon2'],
  tech: ['Flutter', 'Dart', 'Riverpod', 'Node.js', 'Express', 'TypeScript', 'PostgreSQL', 'Prisma', 'GitHub Actions'], repo: 'fresh_fadez',
  screens: [['Home', 'img/fadez-home.webp'], ['Choose a service', 'img/fadez-book-service.webp'], ['Choose a time', 'img/fadez-book-time.webp'], ['My bookings', 'img/fadez-bookings.webp'], ['Dark mode', 'img/fadez-dark-home.webp'], ['Sign in', 'img/fadez-sign-in.webp']] },
{ name: 'Zaka-iOS', kind: 'phone', color: '#e2392a', ink: '#ffffff', short: 'Swift / SwiftData', status: 'Shipped, on-device only', tag: 'The original offline-first expense tracker for iPhone.', private: true,
  text: 'Native SwiftUI and SwiftData. Nothing leaves the phone, and the whole log exports as spreadsheet-clean CSV when you want it elsewhere.',
  pts: ['Sixteen categories, daily totals and a running total for the month', 'Loyalty cards with barcodes drawn by hand as vectors', 'Logic tests and simulator tests run in GitHub Actions'],
  tech: ['Swift', 'SwiftUI', 'SwiftData', 'VisionKit', 'GitHub Actions'], screens: [['Screenshots coming soon', 'img/soon-zakaios.webp']] },
{ name: 'TiroMoMangaung', kind: 'phone', color: '#7a4f6c', ink: '#ffffff', short: 'Flutter / Firestore', tag: 'A local job board that knows how far away each job is.',
  text: 'Connects job seekers with employers around Mangaung. Listings update in real time and show the distance to each job.',
  pts: ['Job seekers get saved jobs, CV uploads and application tracking', 'Employers get company verification and candidate review', 'Role-based security rules, push notifications and offline support'],
  tech: ['Flutter', 'Dart', 'Firebase', 'Firestore'], screens: [['Screenshots coming soon', 'img/soon-tiro.webp']] },
{ name: 'Motiroong-mobile', kind: 'phone', color: '#2f7fc6', ink: '#ffffff', short: 'Flutter / Firebase', status: 'In build for Mangaung Metro Municipality', tag: 'Staff attendance checked by location and fingerprint.', repo: 'motiroong-mobile',
  text: 'Staff clock in and out with on-device biometrics and GPS geofencing, so HR gets records that are hard to tamper with. Raw biometric data never leaves the phone.',
  pts: ['Clients never write directly: the server sets timestamps and location verdicts', 'Passkey-style sign-in with a device secret held in Keychain or Keystore', 'Off-site clock-ins are recorded and flagged, not refused'],
  tech: ['Flutter', 'Dart', 'Firebase', 'Firestore', 'TypeScript'], screens: [['Screenshots coming soon', 'img/soon-motiroong.webp']] },
{ name: 'Jabulile_Dev.github.io', kind: 'laptop', color: '#e8772e', ink: '#17131a', short: 'JavaScript / Three.js', status: 'Live on GitHub Pages', tag: 'This portfolio, built as a working desktop.',
  text: 'Everything opens as a window you can drag, resize and snap, over a live 3D container yard with one container per repo. It is written without a framework, and everything it loads ships with the site.',
  pts: ['Its own window manager, with a Start menu search and live taskbar previews', 'Two Three.js scenes: the container yard and the turnable devices, plus a screen saver', 'Deployed to GitHub Pages and Azure Static Web Apps by GitHub Actions'],
  tech: ['JavaScript', 'Three.js', 'GitHub Actions', 'Azure'], link: ['Visit site', 'https://jabulile1704.github.io/Jabulile_Dev.github.io/'],
  screens: S('desktop', 'Desktop', 'Repos', 'Certificate viewer', 'Device Manager') },
{ name: 'admin-motiroong', kind: 'laptop', color: '#0f8f8c', ink: '#ffffff', short: 'Next.js / Firebase', status: 'In build', tag: 'The admin console behind the attendance app.', private: true,
  text: 'Where supervisors approve staff, review flagged shifts and export records.',
  pts: ['Approve or deny flagged clock-ins', 'Manage sites and their location radius', 'CSV export and a full audit log'],
  tech: ['Next.js', 'React', 'TypeScript', 'Firebase', 'Firestore'], note: 'Real app, sample data', screens: S('adminreal', 'Dashboard', 'Attendance', 'Employees', 'Exceptions', 'Sites', 'Audit log') }];

/* newest first; cur marks current roles */
const CAREER = [
{ cur: 1, when: '2026 to now', role: 'Software Engineering Facilitator', at: 'CTU Training Solutions', pts: ['Teach software design and testing with C# and Java at NQF Level 6', 'Teach ASP.NET, Git and GitHub workflow, and code review', 'Built the AZ-204 bootcamp labs in C# and ASP.NET Core'] },
{ cur: 1, when: '2025 to now', role: 'Founder and Software Developer', at: 'Mashibini Technologies', pts: ['Registered South African software company', 'Took Zaka to Google Play, owning release signing and a closed test with 20+ testers', 'Client and product work, delivered remotely'] },
{ when: '2025 to 2026', role: 'Software Development Facilitator', at: 'WWISE', pts: ['Taught Python, JavaScript, HTML, CSS and SQL', 'Covered designing and consuming web APIs, Power BI and PowerApps'] }];
const EDUCATION = [
{ when: '2024 to 2025', role: 'Advanced Diploma in Information Technology', at: 'Central University of Technology, Free State' },
{ when: '2020 to 2023', role: 'Diploma in Information Technology', at: 'Central University of Technology, Free State' },
{ when: 'Professional standing', role: 'Microsoft Certified Trainer and ETDP SETA assessor', at: 'Accredited to train and to assess' }];

const STACK = [
['Languages', '#e2392a', ['C#', 'Kotlin', 'Swift', 'Dart', 'TypeScript', 'JavaScript', 'Java', 'Python', 'SQL']],
['Mobile', '#f7c531', ['Flutter', 'Jetpack Compose', 'SwiftUI', 'SwiftData', 'Room', 'Riverpod']],
['Web and APIs', '#23a45c', ['ASP.NET Core', 'React', 'Next.js', 'Node.js', 'Express']],
['Data', '#62b1f3', ['PostgreSQL', 'Firestore', 'Prisma', 'Power BI']],
['Cloud', '#ffffff', ['Azure', 'Firebase', 'AWS', 'Oracle Cloud']],
['DevOps and testing', '#e8772e', ['Git', 'GitHub Actions', 'Linux', 'MSTest']],
['Hardware', '#a77a99', ['Arduino', 'C++']]];
/* c code, n name, i issuer, g group, d about, k topics, u in practice, y earned, x valid until, rn renewed since the PDF, v verify link, vid validation number,
   img certificate: img/<name>.webp (large) and img/<name>-s.webp (wall). Without img, a drawn placeholder hangs instead. */
const CERTS=[
{c:'AZ-104',n:'Azure Administrator Associate',i:'Microsoft',g:'Azure',big:1,d:'Running an Azure environment day to day: who has access, what is deployed, how it is connected and whether it is healthy.',k:['Identity and governance','Storage and compute','Virtual networking','Monitoring and backup'],u:'I wrote up my hands-on labs so other people can follow them.',l:['View the labs',GH+'azure-virtual-networking'],img:'cert-AZ-104',y:'12 May 2025',x:'12 May 2027',rn:1,v:'https://learn.microsoft.com/en-us/users/jabulilemashibini-0211/credentials/a560b80bfc70d842'},
{c:'SC-200',n:'Security Operations Analyst Associate',i:'Microsoft',g:'Security',d:'Finding and responding to threats: watching the signals, investigating incidents and shutting attacks down.',k:['Microsoft Sentinel','Microsoft Defender','Hunting with KQL','Incident response'],img:'cert-SC-200',y:'3 November 2025',x:'3 November 2027',rn:1,v:'https://learn.microsoft.com/en-us/users/jabulilemashibini-0211/credentials/b8b3a2b6ac5c29a'},
{c:'AZ-140',n:'Azure Virtual Desktop Specialty',i:'Microsoft',g:'Azure',d:'Delivering Windows desktops and apps from Azure to any device.',k:['Host pools and images','Access and security','User profiles and apps'],img:'cert-AZ-140',y:'21 May 2025',x:'21 May 2027',rn:1,v:'https://learn.microsoft.com/en-us/users/jabulilemashibini-0211/credentials/6ecce09b43e805e8'},
{c:'AZ-204',n:'Azure Developer Associate',i:'Microsoft',g:'Azure',big:1,d:'Building applications on Azure, from the code and storage through to security and monitoring.',k:['App Service and Functions','Blob Storage and Cosmos DB','Authentication and secrets','APIs, events and messages'],u:'I built the AZ-204 bootcamp labs in C# and ASP.NET Core that I teach from.',img:'cert-AZ-204',y:'20 March 2026',x:'20 March 2027',v:'https://learn.microsoft.com/en-us/users/jabulilemashibini-0211/credentials/8eeb0389f1aada9a'},
{c:'AI-200',n:'Azure AI Cloud Developer Associate',i:'Microsoft',g:'Data and AI',d:'The back-end side of AI on Azure: running containers, storing the data and wiring services together securely.',k:['Containerised solutions','Azure data services','Connecting Azure services','Securing and troubleshooting'],img:'cert-AI-200',y:'16 October 2026',x:'16 October 2027',v:'https://learn.microsoft.com/en-us/users/jabulilemashibini-0211/credentials/bab6a3dd89d918a9'},
{c:'AWS',n:'AWS Certified Cloud Practitioner',i:'Amazon Web Services',g:'Other clouds',d:'A broad view of the AWS cloud: its services, security model and billing.',k:['Cloud concepts','Shared responsibility','Core AWS services','Billing and support'],img:'cert-AWS',y:'7 April 2026',x:'7 April 2029',v:'https://aws.amazon.com/verification',vid:'59230809394b4b849771b4cab08d1ff9'},
{c:'DP-700',n:'Fabric Data Engineer Associate',i:'Microsoft',g:'Data and AI',big:1,d:'Building data pipelines and analytics in Microsoft Fabric.',k:['Loading and transforming data','Managing a Fabric workspace','Monitoring and tuning'],img:'cert-DP-700',y:'10 April 2026',x:'10 April 2027',v:'https://learn.microsoft.com/en-us/users/jabulilemashibini-0211/credentials/e85861693d5cb242'},
{c:'PL-300',n:'Power BI Data Analyst Associate',i:'Microsoft',g:'Data and AI',d:'Turning raw data into reports people can make decisions with.',k:['Preparing and modelling data','DAX measures','Report design','Sharing and securing reports'],u:'I have taught Power BI for data and low-code work.',img:'cert-PL-300',y:'7 May 2026',x:'7 May 2027',v:'https://learn.microsoft.com/en-us/users/jabulilemashibini-0211/credentials/5339bffdd76b542c'},
{c:'MCT',n:'Microsoft Certified Trainer',i:'Microsoft',g:'Teaching',d:'Recognition as a trainer who can deliver official Microsoft courses, based on both technical certification and teaching ability.',k:['Instructional skills','Official Microsoft courseware','Technical certification'],u:'It joins the two halves of my work: building software and teaching it.',img:'cert-MCT',y:'5 August 2026',x:'5 August 2027'},
{c:'SC-300',n:'Identity and Access Administrator Associate',i:'Microsoft',g:'Security',d:'Designing and running identity with Microsoft Entra ID, so the right people get the right access and nothing more.',k:['User and external identities','Sign-in and conditional access','App registrations','Access reviews'],img:'cert-SC-300',y:'21 October 2025',x:'Expired 21 October 2026',v:'https://learn.microsoft.com/en-us/users/jabulilemashibini-0211/credentials/efaea8656743709a'},
{c:'OCI',n:'Oracle Cloud Infrastructure 2025 Foundations Associate',i:'Oracle',g:'Other clouds',d:'The building blocks of Oracle’s cloud.',k:['Compute and storage','Networking','Identity and security'],img:'cert-OCI',y:'31 October 2025'},
{c:'AZ-900',n:'Azure Fundamentals',i:'Microsoft',g:'Azure',d:'The groundwork: what cloud computing is, what Azure offers and how it is priced and governed.',k:['Cloud concepts','Core Azure services','Cost and governance'],img:'cert-AZ-900',y:'7 May 2025',v:'https://learn.microsoft.com/en-us/users/jabulilemashibini-0211/credentials/ac22763ff3d359ef'},
{c:'SC-900',n:'Security, Compliance, and Identity Fundamentals',i:'Microsoft',g:'Security',d:'The language of security: identity, zero trust and compliance across Microsoft’s cloud.',k:['Security and identity concepts','Microsoft Entra','Compliance basics'],img:'cert-SC-900',y:'6 October 2025',v:'https://learn.microsoft.com/en-us/users/jabulilemashibini-0211/credentials/69b4c517745efe90'},
{c:'DP-900',n:'Azure Data Fundamentals',i:'Microsoft',g:'Data and AI',d:'Core data ideas and where each kind of data belongs on Azure.',k:['Relational and non-relational data','Analytics workloads','Azure data services'],img:'cert-DP-900',y:'18 January 2026',v:'https://learn.microsoft.com/en-us/users/jabulilemashibini-0211/credentials/9ebb67b17a9891a6'},
{c:'ISO',n:'ISO/IEC 27001:2022 Implementation',i:'WWISE',g:'Security',d:'How an organisation sets up and runs an information security management system.',k:['Risk assessment','Security controls','Policies and audits'],img:'cert-ISO',y:'3 August 2025'},
{c:'PY1',n:'Python Essentials 1',i:'Cisco',g:'Data and AI',d:'Python from first principles: writing, testing and debugging simple programs.',k:['Core syntax and data types','Algorithmic thinking','The standard library'],img:'cert-PY1',y:'14 November 2024',v:'https://www.credly.com/badges/a232a66a-caf4-4e2b-9e2a-9511c14d8055'},
{c:'PY2',n:'Python Essentials 2',i:'Cisco',g:'Data and AI',d:'The next step in Python: larger programs split into modules and modelled with objects.',k:['Multi-module programs','Object-oriented Python','Debugging and refactoring'],img:'cert-PY2',y:'24 June 2025',v:'https://www.credly.com/badges/9d6c4f1d-87ba-4d05-afe3-7a5d688325a2'}];
