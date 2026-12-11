/**
 * All public copy, navigation, and school facts live in this file.
 * Course catalog (category → course → format) lives in content/catalog.ts
 * per the Nov 10, 2026 REIB developer brief and fee schedule.
 * Do not invent PD/IB courses, instructor bios, or live dates until REIB supplies them.
 */

import {
  courses,
  learningCategories,
  partnerAccount,
  upcomingSessions,
} from "@/content/catalog";

export type {
  Course,
  CourseFormatOption,
  DeliveryFormat,
  FloridaTopicId,
  LearningCategory,
  LearningCategoryId,
} from "@/content/catalog";

export {
  courseFormatLabels,
  coursePriceLabel,
  courses,
  coursesForCategory,
  defaultFormat,
  getCourse,
  getLearningCategory,
  learningCategories,
  nextSessionForFormat,
  upcomingSessions,
} from "@/content/catalog";

export type NavItem = {
  label: string;
  href: string;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type Review = {
  id: string;
  quote: string;
  detail: string;
  name?: string;
  avatarSrc?: string;
};

const phoneDisplay = "(407) 574-5920";
const phoneTel = "+14075745920";
const email = "admin@reibinstitute.com";
const schoolName = "Real Estate & International Business Institute";
const schoolShortName = "REIB Institute";
const city = "Orlando";
const logoSrc = "/institute-logos/REIB_Formal_Institutional_Logo.png";
const logoAlt = "REIB Institute, Real Estate & International Business Institute";
const tagline = "Where Education Opens Markets.";
const dbprLicenseNumber = "ZH1003211";
const operatingEntity =
  "Operated by LMJ International Consulting Group LLC, DBA Real Estate & International Business Institute.";
const credentialsLine = `Florida Licensed Real Estate School. School License No. ${dbprLicenseNumber}.`;
const equalOpportunityLine = "Equal opportunity employer.";

export const site = {
  school: {
    name: schoolName,
    shortName: schoolShortName,
    tagline,
    city,
    phoneDisplay,
    phoneTel,
    email,
    logoSrc,
    logoAlt,
    address: `${city}, Florida, USA`,
    hours: "Mon–Fri, 9:00 a.m.–5:00 p.m. ET",
    credentialsLine,
    equalOpportunityLine,
    dbprLicenseNumber,
    operatingEntity,
    licenseLine: `${credentialsLine} ${operatingEntity}`,
    description:
      "Real estate education, professional development, and international business learning. Florida licensing courses plus specialty business development programs.",
  },
  courses,
  learningCategories,
  upcomingSessions,
  headerCta: {
    label: "Real Estate Courses",
    href: "/florida-real-estate",
  },
  nav: [
    { label: "Real Estate Courses", href: "/florida-real-estate" },
    { label: "Professional Development", href: "/professional-development" },
    { label: "International Business", href: "/international-business" },
    { label: "About", href: "/about" },
    { label: "Student Resources", href: "/faq" },
    { label: "Contact Us", href: "/contact" },
  ] satisfies NavItem[],
  legalNav: [
    { label: "Terms & Conditions", href: "/terms" },
    { label: "Refund & Cancellation Policy", href: "/refund" },
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Student Policies", href: "/student-policies" },
    { label: "Student Enrollment Agreement", href: "/enrollment-agreement" },
    { label: "Cookie Policy", href: "/cookies" },
    { label: "Accessibility", href: "/student-policies#accessibility" },
  ] satisfies NavItem[],
  ui: {
    skipToContent: "Skip to content",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    enroll: "Enroll Now",
    orderBook: "Order Book",
    askAboutBook: "Ask About This Book",
    register: "Register",
    requestDates: "Request Next Dates",
    getNotified: "Get Notified",
    viewDatesEnroll: "View Dates & Enroll",
    viewCourse: "View Course",
    dateBookstore: "Ships after you complete checkout",
    timeZoneBookstore: "Delivery timing shown at checkout",
    allCourses: "Browse Florida courses",
    sessionsTitle: "Upcoming live classes",
    sessionsNote:
      "Live class dates appear here when the school publishes a schedule.",
    studentLogin: "Student Login",
    studentLoginHref: partnerAccount,
    formatLabel: "Format",
    chooseFormat: "See formats & enroll",
    seeBookOrder: "See order options",
    fromPrice: "From",
    groupTraining: "Request Group Training",
    learnWithReib: "Learn with REIB Institute",
    orgTrainingTitle: "Training for organizations",
    orgTrainingBody:
      "Brokerages, companies, and professional groups can request tailored sessions.",
    emptyCategoryCourses:
      "No courses are listed in this category yet. Check back when REIB Institute publishes the next schedule, or contact the school for upcoming options.",
    topicsLabel: "Topics",
    filterAll: "All topics",
    filterFormatAll: "All formats",
    sampleReview: "Review",
    sampleStudent: "Student",
    includedTitle: "What is included",
    audienceTitle: "Who it is for",
    footerContact: "Contact",
    footerExplore: "On this site",
    footerLegal: "Legal",
    trustLabel: "The institute",
    seeCourses: "Browse courses",
    viewDetails: "Learn more",
    getLicensed: "Get your license",
    renewLicense: "Renew your license",
    sendMessage: "Send a message",
    openEmail: "Open email app",
    editMessage: "Edit message",
    licenseGuide: "License guide",
    allQuestions: "All questions",
    allReviews: "View all reviews",
    otherCourses: "Other courses",
    courseDetails: "Course details",
    loadingCourse: "Loading this course.",
    breadcrumb: "Breadcrumb",
    enrollNote:
      "Opens the Class Made Easy partner checkout for this school. Video, exam, and payment happen there.",
    priceIntro:
      "Tuition matches the school fee schedule (revised Nov 10, 2026). Confirm the total and format before you pay.",
    courseNumberLabel: "Course number",
    tuitionLabel: "Tuition (USD)",
    languageLabel: "Language",
    dateLabel: "Date",
    timeZoneLabel: "Time zone",
    deliveryLabel: "Delivery",
    dateSelfPaced: "Start anytime after enrollment",
    dateTba: "Dates publish when scheduled",
    timeZoneDefault: "Eastern Time (ET)",
    timeZoneSelfPaced: "Your local time",

    emptyCourses: "No courses are listed yet.",
    emptyFilterCourses: "No courses match these filters. Clear a filter and try again.",
    emptyReviews:
      "Student reviews will appear here once REIB Institute has permission to publish them.",
    emptyFaq: "No questions are listed yet.",
    notFoundTitle: "That page is not on this site.",
    notFoundBody: "Try the course list or go back to the home page.",
    homeLink: "Home",
    errorTitle: "This page hit a problem.",
    errorBody: "Try again. If it keeps happening, call the school.",
    tryAgain: "Try again",
    form: {
      name: "Name",
      nameHint: "The name you want the school to use in a reply.",
      nameError: "Enter your name.",
      email: "Email",
      emailHint: "The address where the school can answer you.",
      emailError: "Enter an email address like name@example.com.",
      phone: "Phone",
      phoneHint: "Optional. Include it if you want a call back.",
      phoneError: "Enter a phone number, or leave this blank.",
      message: "Message",
      messageHint: "Say which course you are asking about.",
      messageError: "Enter a few words so the school knows what you need.",
      submit: "Send message",
      summary: "Check the highlighted fields.",
      readyTitle: "Message sent",
      readyBody: `Thanks. Your message was sent to ${schoolShortName}. We will reply to the email you provided.`,
      readyError:
        "We could not send your message right now. Please try again, or call the school.",
      subject: `Question for ${schoolName}`,
      interest: "I am interested in",
      interestHint: "Pick the closest option so the school can route your note.",
      interestError: "Choose an interest.",
      interestOptions: [
        { value: "registration", label: "Registration" },
        { value: "course-schedule", label: "Course schedule" },
        { value: "technical", label: "Technical" },
        { value: "group-lectures", label: "Group lectures" },
        { value: "partnerships", label: "Partnerships" },
        { value: "instructors", label: "Join Our Faculty" },
      ],
      consentLabel:
        "By clicking here, I am giving REIB Institute consent to contact me via email and/or telephone.",
      organization: "Organization name",
      organizationHint: "Required for group lecture requests.",
      organizationError: "Enter the organization name.",
      groupSize: "Approximate group size",
      groupSizeHint: "Optional. A range is fine.",
      teachingFocus: "Primary teaching focus",
      teachingFocusError: "Choose a teaching focus.",
      teachingFocusOptions: [
        { value: "florida-real-estate", label: "Florida Real Estate" },
        {
          value: "professional-development",
          label: "Professional Development",
        },
        { value: "international-business", label: "International Business" },
        { value: "multiple", label: "More than one area" },
      ],
      teachingExperience: "Years of teaching or industry experience",
      teachingExperienceError: "Share your relevant experience.",
      teachingCredentials: "Licenses or credentials",
      teachingCredentialsHint:
        "Example: Florida real estate license, broker, industry certifications.",
      teachingCredentialsError:
        "List at least one credential or write Not applicable.",
      teachingProfile: "LinkedIn or portfolio URL",
      teachingProfileHint: "Optional.",
    },
  },
  home: {
    metaTitle: "Where Education Opens Markets",
    heroBadge: schoolShortName,
    heroEyebrow: "Your success is our business",
    heroTitle:
      "Florida Real Estate Education & International Business Readiness.",
    heroBody:
      "Whether you're starting a real estate career, advancing your profession or expanding into global markets, we equip you with the knowledge, skills and confidence to succeed.",
    heroPrimary: "Explore Real Estate Courses",
    heroPrimaryHref: "/florida-real-estate",
    heroSecondary: "Explore Professional Training",
    heroSecondaryHref: "/professional-development",
    heroTertiary: "Our 3 Education Pathways",
    heroImage: "/images/hero-banner.jpg",
    heroImageAlt:
      "Adult learners in a classroom taking notes and working on laptops.",
    whyEyebrow: "Why choose REIB",
    whyTitle: "Your Growth. Your Ambition. Our Commitment.",
    whyLede:
      "Your education should support more than your next exam. We want to help you build a career you can be proud of, with practical knowledge and guidance at every stage.",
    benefits: [
      {
        title: "Real-World Learning",
        body: "Build knowledge you can apply beyond the classroom.",
      },
      {
        title: "Personalized Support",
        body: "Get help choosing the course and learning format that fit your goals.",
      },
      {
        title: "Flexible Learning",
        body: "Choose from self-paced, livestream and classroom options where available.",
      },
      {
        title: "Career-Long Growth",
        body: "Return for your next renewal, broker education or professional training as your ambitions evolve.",
      },
    ],
    pathways: [
      {
        title: "Florida Real Estate Education",
        body: "Start your career, renew your license or take the next step toward becoming a broker.",
        cta: "View Courses",
        href: "/florida-real-estate",
      },
      {
        title: "Professional Development",
        body: "Strengthen your sales, negotiation, communication and leadership skills.",
        cta: "Request Information",
        href: "/contact?interest=registration&path=professional-development",
      },
      {
        title: "International Business",
        body: "Build the cultural intelligence and practical knowledge to work across borders.",
        cta: "Request Information",
        href: "/contact?interest=registration&path=international-business",
      },
    ],
    categoriesEyebrow: "Three clear ways to learn",
    categoriesTitle: "Choose your path",
    categoriesLede:
      "Florida real estate stays easy to find. Professional development and international business stay clearly visible.",
    upcomingEyebrow: "Schedule",
    upcomingTitle: "Upcoming live classes",
    upcomingEmpty: "No live sessions are scheduled yet. Request dates for the course you need.",
    learnEyebrow: "The institute",
    learnTitle: "Learn with REIB Institute",
    learnBody:
      "Practical education for careers and businesses: Florida licensing when you need it, and specialty business development as programs are confirmed.",
    learnCta: "About the institute",
    orgEyebrow: "Groups",
    orgTitle: "Training for organizations",
    orgBody:
      "Brokerages, companies, and professional groups can request tailored livestream or in-person sessions.",
    orgCta: "Request Group Training",
    contactEyebrow: "Contact",
    contactTitle: "Talk with the school",
    contactLede:
      "Ask about a course, format, or group training. Video, exams, and payment for published courses open on the partner site.",
  },
  coursesPage: {
    title: "Florida real estate courses",
    lede: "Pre-license, post-license, continuing education, reactivation, and broker courses. Classroom, livestream, correspondence, or self-paced. Tuition from the school fee schedule. Checkout opens on Class Made Easy.",
    getTitle: "Get your license",
    getLede:
      "Sales associate 63-hour and broker 72-hour pre-license courses in classroom, livestream, or self-paced formats.",
    renewTitle: "Renew or reactivate",
    renewLede:
      "Sales post-license, continuing education, reactivation, Core Law, Ethics, and broker post-license Management and Investment (two 30-hour modules).",
    prepTitle: "Exam prep and study aids",
    prepLede:
      "Optional exam prep and study tools. These do not replace required hour courses.",
  },
  reviews: {
    title: "What students say",
    lede: "Authorized student feedback will be published here as it becomes available.",
    note: "REIB Institute only posts reviews that students have authorized for public use.",
    homeCount: 0,
    items: [] as Review[],
  },
  about: {
    title: "About REIB",
    heroTitle: "Where Education Opens Markets",
    lede: "Education that connects knowledge with opportunity. Florida real estate licensing and continuing education, with professional development and international business training available on demand.",
    heroImage: "/images/classroom.jpg",
    heroImageAlt: "Adult learners in a classroom session",
    note: "",
    paragraphs: [
      "REIB Institute was created to help professionals build meaningful careers through education that connects knowledge with opportunity. We offer Florida real estate licensing and continuing education, alongside professional development and international business training available on demand.",
      "Our goal is to help you learn with confidence, grow with purpose and recognize opportunities beyond your familiar market.",
    ],
    introLabel: "About REIB",
    introTitle: "Our Mission & Vision",
    introBody:
      "REIB Institute was created to help professionals build meaningful careers through education that connects knowledge with opportunity.",
    missionTitle: "Our Mission",
    mission:
      "To advance Florida's real estate industry through quality education, professional development and international business training. We equip individuals and organizations with the knowledge, practical skills and cultural intelligence to build successful careers, expand into new markets and compete effectively in an increasingly interconnected world.",
    visionTitle: "Our Vision",
    vision:
      "To become a leading educational institution that bridges Florida's real estate industry with the global business community, developing professionals who think globally, lead confidently and create opportunities beyond borders.",
    introImage: "/images/bright-office.jpg",
    introImageAlt: "Professionals collaborating in a bright office",
    highlights: [
      {
        value: "20+",
        label: "Years of founder real estate industry experience",
      },
      {
        value: "130+",
        label: "Nationalities served through the founder’s career",
      },
      {
        value: "3",
        label: "Educational divisions supporting your next step",
      },
      {
        value: "FL",
        label: "Licensed real estate school",
      },
    ],
    founder: {
      label: "Founder",
      title: "Why I Founded REIB Institute",
      name: "Mona L. Cherkaoui",
      role: "Founder, REIB Institute",
      credentials:
        "Florida Licensed Real Estate Broker & Instructor · Licensed Cross-Cultural Trainer & International Business Strategist · Amazon Bestselling Author",
      image: "/images/mona.jpeg",
      imageAlt: "Mona L. Cherkaoui, Founder of REIB Institute",
      paragraphs: [
        "After more than two decades in real estate and working with clients from over 130 nationalities, I’ve learned that talent and ambition alone are not always enough. Access to the right knowledge, skills and opportunities can make all the difference.",
        "I have seen professionals obtain licenses without being adequately prepared to build a business. I’ve seen talented entrepreneurs struggle to enter new markets because they lacked cultural understanding. And I’ve seen capable individuals underestimate what they could achieve simply because no one showed them what was possible.",
        "REIB Institute was created to help bridge those gaps: an educational institution that goes beyond teaching people what they need to know to pass an examination and prepares them for what comes afterward.",
      ],
      closing:
        "Whatever your next professional ambition may be, we want to help you approach it with knowledge, confidence and a broader perspective.",
      book: {
        label: "Her book",
        title: "From Medina to Mainstreet",
        subtitle:
          "A Woman’s Playbook to Lead, Negotiate and Sell Across Cultures",
        image: "/images/mona-book.jpg",
        imageAlt:
          "Book cover: From Medina to Mainstreet by Mona Loubna Cherkaoui",
        ctaLabel: "Order on Amazon",
        href: "https://www.amazon.com/Medina-Mainstreet-Playbook-Negotiate-Cultures-ebook/dp/B0HSMK7KRZ",
      },
      ctaLabel: "Join Our Faculty",
      ctaHref: "/instructors/apply",
    },
    whyTitle: "Why students choose REIB Institute",
    whyLede:
      "Clear Florida hour paths, multiple study formats, and enrollment that opens on the partner course site.",
    valuesLabel: "Our approach",
    valuesTitle: "Education that supports every stage",
    why: [
      {
        title: "Learn Your Way",
        body: "Choose a format that fits your schedule: self-paced, livestream, classroom, or correspondence where available.",
      },
      {
        title: "Find Your Next Step",
        body: "From your first license to broker education and renewal, we help you see the clear next course.",
      },
      {
        title: "Know Before You Enroll",
        body: "See tuition, course requirements and available formats before you purchase.",
      },
      {
        title: "Licensing Guidance",
        body: "Understand the steps toward Florida licensure with a plain walkthrough of public DBPR requirements.",
      },
      {
        title: "Local Support",
        body: `Connect with our Orlando-based school at ${phoneDisplay} when you need help choosing a path.`,
      },
      {
        title: "Florida Licensed School",
        body: `Florida real estate education from a licensed school. School License No. ${dbprLicenseNumber}.`,
      },
    ],
    facts: [
      { label: "City", value: city },
      { label: "Office phone", value: phoneDisplay },
      { label: "School", value: "Florida licensed" },
      { label: "License", value: dbprLicenseNumber },
    ],
  },
  license: {
    title: "How to get a Florida real estate license",
    lede: "The usual path to a Florida sales associate license, and which course on this site fits each part.",
    disclaimer:
      "This page summarizes public DBPR and Florida Real Estate Commission requirements. It is not legal advice. Fees, forms, and exam rules change. Read the current DBPR checklist before you apply.",
    image: "/images/license-desk.jpg",
    imageAlt: "Documents and a laptop on a desk during license paperwork.",
    timing: {
      title: "How long it takes",
      body: "The 63-hour course comes first. DBPR then reviews the application, you take the state exam, and a broker activates the license. A pre-license completion slip is valid for two years.",
    },
    start: {
      title: "How to start",
      body: "Choose the 63-hour pre-license course. Take it in classroom, livestream, or self-paced format. Enrollment, lessons, and the end-of-course exam open on the partner site.",
    },
    requirementsTitle: "Before you apply",
    requirements: [
      { label: "Age", text: "You must be at least 18." },
      {
        label: "Education",
        text: "You need a high school diploma or the equivalent.",
      },
      {
        label: "Identification",
        text: "DBPR requires a Social Security number on the application.",
      },
    ],
    stages: [
      {
        title: "Finish the 63-hour pre-license course",
        body: "Pass a FREC I sales associate pre-license course of 63 hours, including the end-of-course exam. The completion slip is valid for two years, and you need a current slip to sit for the state exam. A four-year degree in real estate may qualify for an exemption. Confirm that with DBPR before you skip the course.",
        courseSlugs: ["sales-pre-license"],
      },
      {
        title: "Apply to DBPR and submit fingerprints",
        body: "Submit the sales associate application and fee to the Department of Business and Professional Regulation. After you apply, get fingerprinted through a Livescan provider. DBPR asks that the application come before the fingerprints. Results can take several days.",
        courseSlugs: [],
      },
      {
        title: "Pass the state exam",
        body: "When DBPR approves the application, schedule the Florida sales associate exam with Pearson VUE. That exam is separate from the end-of-course exam in the pre-license course. Use the current Candidate Information Booklet for the passing score, identification rules, and what you may bring.",
        courseSlugs: [],
      },
      {
        title: "Have a broker activate the license",
        body: "Passing the state exam does not put you to work on your own. DBPR issues the license, and it stays inactive until a licensed broker activates it. This school does not activate licenses.",
        courseSlugs: [],
      },
      {
        title: "Finish 45-hour post-license education",
        body: "Before the expiration date on your initial license, finish a 45-hour sales associate post-license course. If you miss that deadline, the license can become null and void. DBPR describes a four-year real estate degree as an exemption.",
        courseSlugs: ["sales-post-license"],
      },
      {
        title: "Take 14-hour continuing education later",
        body: "Each later renewal period requires 14 hours: 3 hours of Core Law, 3 hours of Ethics and Business Practices, and 8 hours of specialty education. An active member of the Florida Bar in good standing may be exempt. Tell DBPR if that applies to you.",
        courseSlugs: [
          "continuing-education",
          "core-law",
          "ethics-business-practices",
        ],
      },
    ],
    notes: [
      "If you hold an active real estate license in another state, read the DBPR mutual recognition rules before you enroll in the 63-hour course. Some applicants take a Florida law exam instead.",
      "Broker licensing has its own pre-license and post-license hour rules. Use the 72-hour broker pre-license courses in this catalog when that path applies. Broker Post-License Management is listed as a standalone 30-hour module, not the full 60-hour package.",
    ],
    sourcesTitle: "Official pages",
    sources: [
      {
        label: "DBPR sales associate license checklist",
        href: "https://www.myfloridalicense.com/CheckListDetail.asp?XACT_DEFN_ID=744&clientCode=2501&xactCode=1010",
      },
      {
        label: "Florida Real Estate Commission",
        href: "https://www2.myfloridalicense.com/real-estate-commission/",
      },
    ],
  },
  faq: {
    title: "Frequently asked questions",
    lede: "Straight answers about where class happens, which course to take, and what this school can report.",
    homeCount: 5,
    items: [
      {
        question: "Where do the videos, exams, and payment happen?",
        answer:
          "On the partner course site. Every Enroll button leaves this website. This site does not play video, score exams, or take payment.",
      },
      {
        question: "Which 63-hour option should I pick?",
        answer:
          "Choose classroom or livestream if you want a set schedule. Choose self-paced if you need to study around work. All three are 63-hour sales associate pre-license courses. You still take the state exam after the course.",
      },
      {
        question: "I have a new sales associate license. Which course is for the first renewal?",
        answer:
          "The 45-hour post-license course. Finish it before the expiration date on your initial license. Missing that deadline can make the license null and void.",
      },
      {
        question: "I have renewed before. What do I take now?",
        answer:
          "The 14-hour continuing education course: 3 hours Core Law, 3 hours Ethics and Business Practices, and 8 hours of specialty education.",
      },
      {
        question: "Can the school report my completion to DBPR?",
        answer:
          "Ask the office which courses this school can report for your license cycle. Call or use the contact form if you need confirmation for a specific course.",
      },
      {
        question: "How long is a pre-license completion slip good for?",
        answer:
          "Two years from the date you complete the 63-hour course. An expired slip is not accepted at the state exam.",
      },
      {
        question: "Does finishing the course give me a license?",
        answer:
          "No. You still apply to DBPR, submit fingerprints, pass the state exam, and have a broker activate the license.",
      },
      {
        question: "How do I ask the school a question?",
        answer: `Call the office at ${phoneDisplay}. You can also use the contact form on this site to prepare your details, then call with your question.`,
      },
    ] satisfies FaqItem[],
  },
  contact: {
    title: "Contact",
    label: "Contact us",
    heading: "Send a message",
    lede: "Choose a topic, share a few details, and we’ll help you find the right next step.",
    reachTitle: "Reach us",
    reachLede: "Call the office for course questions, formats, and next steps.",
    accessTitle: "Course access",
    accessBody:
      "Video, exams, and payment stay on the partner site. Use Enroll on the course you want. For questions, call the office number on this site.",
  },
  instructorsApply: {
    title: "Join Our Faculty",
    label: "Faculty",
    heading: "Join Our Faculty",
    subhead: "Share Your Expertise. Shape the Future of Business.",
    lede: "REIB Institute welcomes qualified real estate instructors, industry experts and accomplished professionals passionate about education, professional development and international business.",
    body: "Join a selective network of educators committed to developing talent, advancing careers and preparing professionals to compete locally and globally.",
    breadcrumb: "Join Our Faculty",
    submitLabel: "Apply to Join Our Faculty",
  },
  privacy: {
    title: "Privacy Policy",
    lede: "REIB Institute respects the privacy of its students, website visitors, clients and business partners.",
    note: operatingEntity,
    sections: [
      {
        heading: "Information Collection",
        body: "We may collect personal, professional, enrollment, educational, billing and technical information necessary to provide our services. On this website that may include contact-form details you choose to share, basic technical data from your browser, and cookie preference choices. Course accounts, video progress, exams and payment details are handled on authorized educational technology providers such as Class Made Easy.",
      },
      {
        heading: "Use of Information",
        body: "Information may be used to process enrollments, deliver educational services, verify student identity, maintain educational records, issue certificates, fulfill regulatory reporting requirements, provide student support and communicate relevant educational opportunities.",
      },
      {
        heading: "Information Sharing",
        body: "Information may be shared with authorized educational technology providers, payment processors, instructors, regulatory authorities and other service providers when necessary to deliver services or comply with legal obligations. Enrollment and student-login links open Class Made Easy, which has its own privacy practices for accounts, video, exams and payment.",
      },
      {
        heading: "Technology & Tracking",
        body: "This marketing site is hosted on infrastructure that may process technical logs needed to operate the site. We do not currently load third-party advertising trackers on this marketing site. Class Made Easy and payment processors may use their own cookies and tracking when you leave this site to enroll or log in.",
      },
      {
        heading: "Information Security",
        body: "We use reasonable administrative, technical and organizational safeguards designed to protect personal information. However, no electronic system can guarantee absolute security.",
      },
      {
        heading: "Data Retention",
        body: "Information is retained as necessary to fulfill educational, contractual, operational and regulatory obligations.",
      },
      {
        heading: "Marketing Communications",
        body: "Individuals may unsubscribe from promotional communications at any time. Essential enrollment, regulatory and course-related communications may continue.",
      },
      {
        heading: "Privacy Rights",
        body: "Individuals may request access, correction or deletion of personal information, subject to applicable laws and mandatory recordkeeping requirements.",
      },
      {
        heading: "Contact",
        body: "Privacy-related inquiries may be submitted through our Contact Us page.",
      },
    ],
  },
  terms: {
    title: "Terms of Use & Conditions of Enrollment",
    lede: "These Terms and Conditions govern your use of the REIB Institute website, educational programs, course materials and related services.",
    note: `${operatingEntity} By accessing our website or affirmatively accepting the applicable enrollment terms, you agree to the terms governing the relevant services. If you do not agree, do not purchase or access the services.`,
    sections: [
      {
        heading: "1. Acceptance of Terms",
        body: "REIB Institute is operated by LMJ International Consulting Group LLC, DBA Real Estate & International Business Institute. By accessing our website or affirmatively accepting the applicable enrollment terms, you agree to the terms governing the relevant services. If you do not agree, do not purchase or access the services.",
      },
      {
        heading: "2. Scope of Services",
        body: "Programs may include Florida real estate licensing, post-licensing, continuing education and reactivation; professional development; international business; leadership, sales and negotiation; corporate training and digital resources. Availability, approvals, eligibility and delivery formats vary. Enrollment, video access, exams, student accounts and payment may be completed through authorized educational technology providers such as Class Made Easy.",
      },
      {
        heading: "3. Tuition and No-Refund Policy",
        body: "ALL SALES ARE FINAL. Course purchases, registration fees and educational program fees are non-refundable except where required by applicable law or expressly provided in a written enrollment agreement. Subject to law, change of mind, scheduling conflicts, incorrect selection, nonattendance, noncompletion, exam failure, missed deadlines and access expiration do not entitle students to refunds, credits or exchanges. See the Refund & Cancellation Policy.",
      },
      {
        heading: "4. Student Responsibility",
        body: "Students must verify licensing status, eligibility, deadlines, prerequisites, course selection and disclosed technical requirements. General guidance does not replace confirmation with the appropriate regulatory authority.",
      },
      {
        heading: "5. Course Access and Expiration",
        body: "Access is limited to the disclosed enrollment period. Lifetime access is not implied. Extensions or re-enrollment may require disclosed fees and approval. Enrollment is personal and may not be transferred or shared without written authorization.",
      },
      {
        heading: "6. Rescheduling and Nonattendance",
        body: "Transfers, extensions and rescheduling are subject to availability, written approval, applicable regulations and disclosed fees. Nonattendance or partial attendance does not entitle students to a refund except as required by law.",
      },
      {
        heading: "7. Institute Changes and Cancellations",
        body: "We may reasonably modify instructors, schedules, facilities or delivery arrangements where legally permitted. If a program is canceled, an alternative or appropriate remedy may be offered. Refunds will be provided when required by law or the enrollment agreement.",
      },
      {
        heading: "8. Academic Integrity",
        body: "Students must meet attendance, participation, identity verification and assessment requirements. Cheating, impersonation, account sharing, falsification, circumvention of timers and unauthorized automated completion are prohibited. Documented misconduct may result in suspension, invalidation of improperly completed work or regulatory reporting, subject to applicable law.",
      },
      {
        heading: "9. Intellectual Property",
        body: "Materials remain the property of the Institute or respective owners and licensors. Enrollment grants limited personal, nonexclusive, nontransferable learning access. Unauthorized recording, copying, distribution, resale, translation, adaptation, commercial exploitation, AI uploads and use of protected materials in competing courses are prohibited, subject to legally protected uses and accommodations.",
      },
      {
        heading: "10. Student Conduct",
        body: "Harassment, discrimination, threats, disruption and unauthorized solicitation are prohibited. Reasonable disciplinary procedures apply. Lawful criticism and legitimate complaints remain protected.",
      },
      {
        heading: "11. No Guarantee",
        body: "Enrollment does not guarantee examination passage, licensing, renewal, employment, income, sales, investment success or foreign credential recognition. The Institute does not offer compensation conditioned on failure to pass the Florida state real estate licensing examination.",
      },
      {
        heading: "12. Certificates and Reporting",
        body: "Certificates and credits are issued after applicable requirements are satisfied. Students must provide accurate information. The Institute will comply with required reporting timelines and is not responsible for delays solely attributable to external agencies or inaccurate student information.",
      },
      {
        heading: "13. Educational Information",
        body: "Materials are educational and do not constitute individualized legal, tax, financial, investment, immigration or other regulated advice. Verify current requirements and consult qualified professionals.",
      },
      {
        heading: "14. Technology and Third Parties",
        body: "Students must maintain disclosed technical requirements. Third-party learning, payment and video services may have separate terms. Material technical failures preventing delivery will be addressed with appropriate remedies under applicable law.",
      },
      {
        heading: "15. Payments and Disputes",
        body: "Use authorized payment methods and accurate billing information. Prices and fees are disclosed before purchase. Discounts are not retroactive unless authorized. The Institute may contest unsupported or fraudulent disputes using transaction and participation records. Lawful chargeback rights are preserved.",
      },
      {
        heading: "16. Limitation of Liability",
        body: "To the maximum extent permitted by law, the Institute and its representatives are not liable for indirect, incidental, special or consequential damages; aggregate liability for a purchase is limited to the amount paid where legally permitted. Nonwaivable liability, fraud, intentional misconduct and mandatory consumer protections are excluded from these limitations.",
      },
      {
        heading: "17. Indemnification",
        body: "To the extent permitted by law, users agree to hold the Institute harmless against third-party claims and reasonable legal expenses arising from their unlawful conduct, infringement, fraud or material misuse. This does not cover the Institute’s own unlawful conduct or nontransferable liability.",
      },
      {
        heading: "18. Privacy and Records",
        body: "Personal information and educational records are handled under our Privacy Policy and applicable law. Necessary information may be shared with regulators and authorized service providers.",
      },
      {
        heading: "19. Events Beyond Reasonable Control",
        body: "The Institute is not responsible for delays beyond its reasonable control and will make reasonable efforts to resume services or provide alternatives. Mandatory refund and consumer rights remain intact.",
      },
      {
        heading: "20. Governing Law and Disputes",
        body: "Florida law applies subject to federal law and mandatory consumer protections. Good-faith written resolution is encouraged. Where legally permitted, disputes shall be brought in a competent court in Orange County, Florida. Regulatory complaints and protected remedies remain available.",
      },
      {
        heading: "21. Modifications and Severability",
        body: "Material changes apply prospectively and do not diminish prior contractual or statutory rights. Unenforceable provisions do not invalidate remaining provisions where legally permitted. Mandatory laws and enrollment requirements control conflicts.",
      },
      {
        heading: "22. Contact",
        body: `Questions may be submitted through Contact Us. ${operatingEntity}, Orlando, Florida, USA. ${credentialsLine}`,
      },
    ],
  },
  refund: {
    title: "Refund & Cancellation Policy",
    lede: "All Sales Are Final",
    note: "All course purchases, registration fees, digital educational materials and training program fees are non-refundable, except where required by applicable law or expressly stated in a written enrollment agreement. Students are responsible for reviewing course descriptions, eligibility requirements, instructional formats, schedules and access periods before completing their purchase.",
    sections: [
      {
        heading: "Non-Refundable Purchases",
        body: "Subject to applicable law, refunds will not be issued due to:",
        items: [
          "Incorrect course selection.",
          "Change of mind or personal circumstances.",
          "Scheduling conflicts.",
          "Failure to attend or complete a course.",
          "Failure to pass an examination.",
          "Expiration of course access.",
          "Missed licensing or renewal deadlines.",
          "Withdrawal from a program.",
          "Failure to meet disclosed technical requirements.",
        ],
      },
      {
        heading: "Transfers and Rescheduling",
        body: "Course transfers, extensions and rescheduling are subject to written approval, availability, applicable regulations and administrative fees disclosed to the student. Enrollment is personal and may not be transferred to another individual without prior written authorization. Promotional purchases follow the same policy unless otherwise stated.",
      },
      {
        heading: "Institute Cancellations",
        body: "If REIB Institute cancels a program, students may be offered an alternative session, equivalent course or refund, as appropriate and required by applicable law.",
      },
      {
        heading: "Consumer Rights",
        body: "Nothing in this policy limits mandatory consumer protection, refund or cancellation rights established by applicable law. Students are encouraged to contact the Institute about billing concerns. Lawful payment disputes remain preserved.",
      },
    ],
  },
  studentPolicies: {
    title: "Student Policies",
    lede: "Everything you need to know about your educational experience at REIB Institute.",
    sections: [
      {
        heading: "Academic Integrity & Student Conduct",
        body: "Students must participate honestly and respectfully. Cheating, impersonation, falsification, account sharing, bypassing timers, unauthorized AI completion, exam copying, harassment, discrimination, threats, disruption, solicitation and unauthorized system access are prohibited. Depending on severity, documented violations may lead to warning, suspension, invalidation of improperly completed work, removal or appropriate regulatory reporting. The Institute will provide reasonable notice and opportunity to respond. Tuition forfeiture is subject to law. Legitimate complaints and lawful criticism are protected.",
      },
      {
        heading: "Attendance & Course Completion",
        body: "Students must satisfy disclosed attendance, participation, assessment and identity requirements. Certificates and regulatory credits are issued only when applicable requirements are met. Provide accurate license information and complete courses before regulatory deadlines.",
      },
      {
        heading: "Course Access & Expiration",
        body: "Access is limited to the disclosed enrollment period. Extensions, transfers and re-enrollment require approval and may involve disclosed fees. No lifetime access is implied.",
      },
      {
        heading: "Intellectual Property & Copyright",
        body: "Institute-owned curricula, presentations, recordings, assessments, trademarks and digital resources remain the property of LMJ International Consulting Group LLC; third-party materials remain with their owners. Personal learning access does not transfer ownership. Unauthorized copying, recording, resale, distribution, translation, commercial use, AI uploads or training, removal of copyright notices and false affiliation are prohibited subject to lawful uses and accommodations.",
      },
      {
        heading: "Student Complaints & Appeals",
        body: "Submit concerns in writing with name, contact details, course, dates, supporting documentation and requested resolution through Contact Us. The Institute will review evidence and applicable requirements. Appeals should identify grounds and supporting information; where practicable, an independent reviewer will consider them. Regulatory complaints and lawful remedies remain available. Unlawful retaliation is prohibited.",
      },
      {
        heading: "Accessibility & Accommodations",
        body: "The Institute is committed to equal access. Contact us as early as possible for reasonable accommodations. Requests are evaluated individually; supporting information may be requested where lawful. Late requests are not automatically denied. Essential regulatory requirements cannot be waived. Accommodation information is handled confidentially as required by law.",
      },
    ],
  },
  enrollmentAgreement: {
    title: "Student Enrollment Agreement",
    lede: "These enrollment conditions apply when you register for a REIB Institute course. Course-specific disclosures appear at checkout. Affirmative acceptance is also required in the Class Made Easy payment flow.",
    note: "My electronic acceptance constitutes agreement to these conditions to the extent permitted by law. Nothing waives mandatory statutory or regulatory protections.",
    sections: [
      {
        heading: "Enrollment acknowledgments",
        body: "By enrolling, I confirm each of the following:",
        items: [
          "I have reviewed the course description, format, tuition, access period and prerequisites.",
          "I am responsible for selecting the appropriate course and verifying licensing requirements.",
          "I understand purchases are final and non-refundable except where required by law or expressly stated in this agreement.",
          "I understand enrollment does not guarantee examination success, licensing, employment or financial outcomes.",
          "I agree to complete required coursework, examinations, attendance and identity verification.",
          "I understand access is limited to the disclosed enrollment period.",
          "I will not share credentials, transfer enrollment or allow another person to complete my work.",
          "I acknowledge intellectual property restrictions, subject to lawful uses.",
          "I agree to professional conduct and academic integrity standards.",
          "I acknowledge required educational recordkeeping and regulatory reporting.",
          "I understand documented misconduct may result in disciplinary action or invalidation of improperly completed work.",
          "I have reviewed the Terms, Refund Policy, Privacy Policy and Student Policies.",
        ],
      },
    ],
  },
  cookies: {
    title: "Cookie Policy",
    lede: "How this website uses cookies and similar technologies.",
    note: "This policy reflects the current marketing site. It will be updated if analytics or marketing cookies are added later.",
    sections: [
      {
        heading: "Essential cookies",
        body: "This marketing site may use essential cookies or similar technologies needed for security, basic functionality and load balancing. These are necessary to operate the site.",
      },
      {
        heading: "Analytics and marketing cookies",
        body: "We do not currently load third-party advertising or analytics trackers on this marketing site. If that changes, this policy will be updated and, where required, consent controls will be provided.",
      },
      {
        heading: "Third-party platforms",
        body: "When you leave this site for student login, enrollment or payment on Class Made Easy or other authorized providers, those platforms may use their own cookies and tracking under their policies.",
      },
      {
        heading: "Browser controls",
        body: "You may manage cookies through your browser settings. Blocking essential cookies may affect site functionality. See also our Privacy Policy.",
      },
      {
        heading: "Contact",
        body: "Questions about cookies or privacy may be submitted through the Contact Us page.",
      },
    ],
  },
};
