import type {
  CompetitionItem,
  ConferenceAboutData,
  ConferenceHeroData,
  EventContactData,
  GuidelinesData,
  PageMeta,
  SubthemeItem,
} from '../types';

export const CONFERENCE_META: PageMeta = {
  title: 'Manthan 2027 | National Youth Conference',
  description:
    'Manthan: 22nd National Youth Conference under YUVA 2027. Theme: Developing the Indian Model of Sustainable and Inclusive Development: Roles and Responsibilities of Indian Youth.',
};

export const CONFERENCE_HERO: ConferenceHeroData = {
  title: 'Manthan 2027',
  editionNumber: '22',
  editionSuffix: 'nd',
  subtitleTail: 'National Youth Conference · January 12-13, 2027',
};

export const CONFERENCE_ABOUT: ConferenceAboutData = {
  heading: 'About The Conference',
  paragraphs: [
    'India stands at the crossroads of its ancient cultural heritage and a dynamic digital future. Our heritage is a living force that provides national identity and unity, while our digitally native youth possess the fluency to drive innovation and growth. The central challenge is bridging these two worlds.',
    'Our youth are the essential solution—a natural bridge between the past and the future. With their energy, ideas, and technological savvy, they are uniquely positioned to reimagine our cultural legacy in a contemporary context.',
    "By harnessing digital platforms, they can preserve traditional arts, share ancient wisdom with a global audience, and create new expressions that blend the old with the new. This process strengthens our cultural fabric, creates economic opportunities, and enhances India's soft power on the global stage. Empowering our youth with both cultural values and digital skills is a fundamental necessity for nation-building.",
  ],
  poster: {
    src: '/img/posters/manthan-poster.png',
    alt: 'Manthan poster artwork',
  },
  centralTheme: {
    label: 'Conference Central Theme',
    quote:
      '"Developing the Indian Model of Sustainable and Inclusive Development: Roles and Responsibilities of Indian Youth"',
  },
};

export const CONFERENCE_SUBTHEMES: SubthemeItem[] = [
  {
    number: '01',
    title:
      'Strengthening Agriculture for modern living through Resource Efficiency and Self-Sustainable Food systems',
    description:
      "Agriculture remains the backbone of India's economy and food security, yet it faces growing challenges such as climate change, depleting natural resources, and changing consumption patterns. This sub-theme focuses on building self-sustainable food systems by promoting resource-efficient agricultural practices that balance productivity with environmental conservation. It encourages the adoption of climate-smart farming, precision agriculture and regenerative practices. It also highlights the pivotal role of youth in developing efficient value chains, local food systems, post-harvest innovation to enhance productivity. Our vision is to foster a future-ready agricultural ecosystem that balances productivity with self-sufficiency, ensuring food security and contributing to an Atmanirbhar Bharat.",
  },
  {
    number: '02',
    title:
      'Preparing Technology enabled Healthcare systems for Accessible and Equitable care.',
    description:
      'As India advances towards a technology-driven future, building an accessible, equitable, and resilient healthcare system has become a national priority. However, disparities in accessibility, affordability, and quality of healthcare continue to persist. This subtheme explores how technology can bridge these gaps by creating healthcare systems that are efficient and inclusive. It encourages the integration of artificial intelligence, predictive analytics, and data-driven decision-making to improve preventive care, early diagnosis and treatment. It recognizes youth as catalysts of transformation, build scalable technologies and reduce disparities across India. Our vision is to empower youth-driven healthcare innovation that strengthens public health systems, expands access to quality care and safeguards the well-being of every citizen.',
  },
  {
    number: '03',
    title: 'Fostering Rural Entrepreneurship for Youth Employment',
    description:
      "India's villages have immense potential to become centres of innovation, enterprise, and economic growth. However, many young people still migrate to cities because of limited employment opportunities in rural areas. This subtheme focuses on encouraging rural entrepreneurship by helping youth transform local resources, traditional knowledge, and innovative ideas into sustainable businesses. It promotes skill development, access to finance, digital technologies, market linkages, and mentorship so that young entrepreneurs can create jobs not only for themselves but also for their communities. Special emphasis is placed on agriculture-based enterprises, rural industries, social enterprises, and local value addition. Our vision is to build self-reliant rural economies where young people become job creators rather than job seekers, contributing to inclusive growth, reducing migration, and strengthening India's overall economic development.",
  },
  {
    number: '04',
    title:
      'Building Digitally Supported Educational Institutes for Skilled, Responsible and Globally Competent Youth',
    description:
      "India's education system must prepare young people not only for today's jobs but also for the opportunities and challenges of the future. This subtheme highlights the need to transform educational institutions so they can prepare young people for the demands of a rapidly changing world. It focuses on creating educational institutions that effectively use digital technologies to improve learning, skill development, and equal access to quality education. At the same time, education should nurture values, critical thinking, leadership, innovation, and social responsibility alongside technical knowledge. This subtheme also highlights the importance of reducing the digital divide so that every student benefits from technology-enabled learning. Our vision is to build an education system that develops skilled, ethical, adaptable, and globally competitive youth who can contribute meaningfully to India's progress and nation-building.",
  },
];

export const MANTHAN_COMPETITIONS: CompetitionItem[] = [
  {
    id: 'samadhan',
    pillLabel: 'SAMADHAN (Idea Pitching)',
    poster: '/img/posters/samadhan-poster.png',
    posterAlt: 'SAMADHAN: The Idea Pitching Competition Poster',
    tag: 'Idea Pitching & Start-Ups',
    title: 'SAMADHAN',
    tagline: 'The Idea Pitching Competition · Launchpad for Scalable Impact',
    description:
      "SAMADHAN is a premier innovation platform designed to bridge the gap between visionary problem-solvers and industry leadership. Hosted under MANTHAN, the 22nd National Youth Conference, this event challenges driven youth, early-stage start-ups, and tech enthusiasts to engineer practical solutions for India's most pressing real-world challenges. Rather than a traditional competition, SAMADHAN operates as a dynamic launchpad for scalable impact. Participants are invited to build and present physical working models or functional software prototypes addressing critical national themes.",
    meta: [
      { label: 'Dates', value: '12–13 January 2027' },
      { label: 'Venue', value: 'GBPUAT, Pantnagar' },
      {
        label: 'Registration Deadline',
        value: '10 December 2026',
        highlight: true,
      },
      { label: 'Team Size', value: 'Individual or up to 3 Members' },
    ],
    sections: [
      {
        icon: 'star',
        title: 'Why You Should Pitch',
        type: 'list',
        items: [
          [
            { strong: 'Pitch Directly to Founders & VCs:' },
            ' Step onto the stage to pitch directly to an esteemed panel of startup founders, business leaders, and venture capitalists.',
          ],
          [
            { strong: 'Funding & Future Collaborations:' },
            ' Unlock exclusive networking, incubation access, and funding connections necessary to bring your ideas to life.',
          ],
          [
            { strong: 'Mentorship & TRL Guidance:' },
            ' Access vital Technology Readiness Level (TRL) guidance, peer learning, and direct mentorship from industry veterans.',
          ],
          [
            { strong: 'Themes Addressed:' },
            ' Resource-efficient agriculture, technology-enabled healthcare, rural entrepreneurship, or digitally supported educational systems.',
          ],
        ],
      },
      {
        icon: 'clock',
        title: 'Format & Rounds',
        type: 'list',
        items: [
          [
            { strong: 'Round 1 (Online Executive Summary):' },
            ' Submit a conceptual brief (max 1500 words) articulating the Problem Statement, Proposed Solution, 2–3 Logical Arguments, and supporting data by ',
            { strong: 'December 10, 2026' },
            '.',
          ],
          [
            { strong: 'Round 2 (Final On-Campus Pitch):' },
            ' Shortlisted teams demonstrate solutions practically via a Physical Working Model, Functional Software Prototype, or suitable working format on ',
            { strong: 'January 12–13, 2027' },
            ' at Pantnagar. Each team is allotted 10 minutes to present to the jury.',
          ],
        ],
      },
    ],
    coordinators: [
      { name: 'Akshat Gupta', phone: '8077740419', display: '+91 80777 40419' },
      { name: 'Palak Pandey', phone: '6398038061', display: '+91 63980 38061' },
    ],
    brochureHref: '/docs/samadhan-brochure.pdf',
    registerHref: 'https://forms.gle/6RnbJbcr39h3rUw48',
  },
  {
    id: 'vichaardhara',
    pillLabel: 'VICHAAR-DHARA (Innovation Relay)',
    poster: '/img/posters/vichaardhara-poster.png',
    posterAlt: 'VICHAAR-DHARA: The Innovation Relay Poster',
    tag: 'Collaborative Innovation Challenge',
    title: 'VICHAAR-DHARA',
    tagline: 'The Innovation Relay · Build, Refine, Transform',
    description:
      'An inter-team collaborative innovation challenge under MANTHAN: 22nd National Youth Conference, designed to foster creativity, critical thinking, teamwork, and problem-solving. Teams of three members develop solutions to a given problem statement, which will be passed through multiple relay rounds for other teams to refine with innovative ideas and improvements.',
    meta: [
      { label: 'Dates', value: '12–13 January 2027' },
      { label: 'Venue', value: 'GBPUAT, Pantnagar' },
      {
        label: 'Registration Deadline',
        value: '10 December 2026',
        highlight: true,
      },
      { label: 'Team Composition', value: 'Strictly 3 Members per Team' },
    ],
    sections: [
      {
        icon: 'bolt',
        title: 'The Innovation Relay Structure',
        type: 'list',
        items: [
          [
            { strong: 'Common Problem Statement:' },
            ' All teams receive the same problem statement at the start with a one-page brief covering context, key facts, and constraints.',
          ],
          [
            { strong: 'Round 1 (Initial Canvas):' },
            ' Each team articulates its solution on the provided canvas — the problem as understood, proposed solution, mechanics, and required resources.',
          ],
          [
            { strong: 'Relay Rounds (Iterative Refinement):' },
            ' Canvases rotate across teams. Each team adds constructive refinements on assigned focus areas (Cost & Resources, User Adoption, Technology & Data, Risks & Sustainability), building on existing solutions without erasing.',
          ],
          [
            { strong: 'Final Round (Integration & Pitch):' },
            ' Canvases return to original teams. The team reviews all peer inputs (categorising as Adopted, Partly Adopted, or Not Adopted with rationales), then pitches the consolidated master solution.',
          ],
        ],
      },
      {
        icon: 'trophy',
        title: 'Evaluation & Awards',
        type: 'list',
        items: [
          [
            "Judging evaluates initial and final solutions, constructive contributions made to other teams' canvases, and final team presentations.",
          ],
          [
            { strong: 'Special awards for the Top 5 teams' },
            '; Certificate of Participation awarded to all registered delegates.',
          ],
        ],
      },
    ],
    coordinators: [
      { name: 'Divya Sharma', phone: '9410576650', display: '+91 94105 76650' },
      {
        name: 'Chirag Bhatia',
        phone: '6396297772',
        display: '+91 63962 97772',
      },
      {
        name: 'Manthan Sadana',
        phone: '9837624661',
        display: '+91 98376 24661',
      },
    ],
    brochureHref: '/docs/vichaardhara-brochure.pdf',
    registerHref: 'https://forms.gle/6RnbJbcr39h3rUw48',
  },
  {
    id: 'infographic',
    pillLabel: 'Infographic Contest',
    poster: '/img/posters/infographic-poster.png',
    posterAlt: 'Infographic Contest Poster',
    tag: 'Visual Research & Solutions',
    title: 'INFOGRAPHIC CONTEST',
    tagline: 'Present Insights and Envision Solutions!',
    description:
      'The Infographic Contest, organised under MANTHAN: 22nd National Youth Conference by Vivekanand Swadhyay Mandal, GBPUAT Pantnagar, invites students, researchers, and innovators to present creative, research-based solutions through infographic posters. The competition challenges forward-thinking minds to design data-driven visual solutions centered on four subthemes.',
    meta: [
      { label: 'Dates', value: '12–13 January 2027' },
      { label: 'Venue', value: 'GBPUAT, Pantnagar' },
      {
        label: 'Registration Deadline',
        value: '10 December 2026',
        highlight: true,
      },
      { label: 'Poster Dimensions', value: 'A3 Size Physical Print' },
    ],
    sections: [
      {
        icon: 'document',
        title: 'Guidelines & Evaluation',
        type: 'list',
        items: [
          [
            { strong: 'Topic Selection:' },
            ' Entrants select any ONE of the four conference subthemes (Sustainable Agriculture, Accessible Healthcare, Rural Entrepreneurship, or Digital Education).',
          ],
          [
            { strong: 'Physical Poster & Brief:' },
            ' Translate insights into an ',
            { strong: 'A3-sized' },
            ' printed poster, accompanied by an explanatory summary of no more than ',
            { strong: '500 words' },
            '.',
          ],
          [
            { strong: 'Presentation:' },
            ' Participants bring their printed posters to the conference venue to deliver a ',
            { strong: '10-minute maximum' },
            ' in-person presentation to the jury.',
          ],
          [
            { strong: 'Factual Integrity:' },
            ' Strict factual integrity and proper citation of external data is mandatory. Plagiarism is strictly prohibited.',
          ],
          [
            { strong: 'Judging Criteria:' },
            ' Evaluated on Relevance to Topics, Research & Factual Accuracy, Innovation & Originality, Visual Communication, and Presentation Skills.',
          ],
          [
            { strong: 'Awards:' },
            ' ',
            { strong: 'Special awards for the Top 5 Infographic Posters' },
            '; official Certificate of Participation for all registered participants.',
          ],
        ],
      },
    ],
    coordinators: [
      {
        name: 'Saksham Chhabra',
        phone: '9389801077',
        display: '+91 93898 01077',
      },
      {
        name: 'Kavya Upadhyay',
        phone: '9389913527',
        display: '+91 93899 13527',
      },
      {
        name: 'Tannu Kalauni',
        phone: '9058067550',
        display: '+91 90580 67550',
      },
    ],
    brochureHref: '/docs/infographic-brochure.pdf',
    registerHref: 'https://forms.gle/6RnbJbcr39h3rUw48',
  },
  {
    id: 'sanchaar',
    pillLabel: 'SANCHAAR (Newsroom Contest)',
    poster: '/img/posters/sanchaar-poster.png',
    posterAlt: 'SANCHAAR: The Newsroom Contest Poster',
    tag: 'Media & Journalism Challenge',
    title: 'SANCHAAR',
    tagline: 'The Newsroom Contest · “Arise, Awake, and Let Your Stories Lead.”',
    description:
      'SANCHAAR brings the excitement of journalism and media to life where participants take on the roles of reporters, editors, and content creators to become the voice behind the stories. From capturing live moments, crafting compelling articles to creating engaging news videos, experience the world of reporting, editing, and storytelling at the national youth awakening festival YUVA 2027! Includes an exclusive Content Creation Workshop for participants.',
    meta: [
      { label: 'Dates', value: '12–13 January 2027' },
      { label: 'Venue', value: 'GBPUAT, Pantnagar' },
      {
        label: 'Registration Deadline',
        value: '10 December 2026',
        highlight: true,
      },
      { label: 'Team Size', value: 'Max 3 Members per Team' },
    ],
    sections: [
      {
        icon: 'film',
        title: 'Three Exciting Event Categories (Select One)',
        type: 'categories',
        categories: [
          {
            title: '1. Live Reporting',
            content: [
              'Cover festival activities comprehensively from 12th Jan until forenoon of 13th Jan. Submit ',
              { strong: 'three reels' },
              ' (max 45 seconds each). Final submission by ',
              { strong: '11:00 AM on Jan 13, 2027' },
              '.',
            ],
          },
          {
            title: '2. Editorial Desk',
            content: [
              "Prepare news articles covering the day's activities and complete event documentation. Submit ",
              { strong: 'four articles' },
              ' (two 500-word short and two 1000-word long articles) by ',
              { strong: '11:00 AM on Jan 13, 2027' },
              '.',
            ],
          },
          {
            title: '3. Newsroom Studio',
            content: [
              'Produce newsroom-studio style comprehensive video coverage. Submit ',
              { strong: 'one video' },
              ' in .mp4 format of 3 minutes duration by ',
              { strong: '11:00 AM on Jan 13, 2027' },
              '.',
            ],
          },
        ],
      },
      {
        icon: 'trophy',
        title: 'Eligibility & Awards',
        type: 'list',
        items: [
          [
            'Open to undergraduate and postgraduate students, PhD scholars, aspiring journalists, digital creators, and students from any academic discipline across India.',
          ],
          [
            { strong: 'Special awards for the Top 3 entries in each category' },
            '; Certificate of Participation awarded to all registered participants.',
          ],
        ],
      },
    ],
    coordinators: [
      {
        name: 'Anshika Goyal',
        phone: '9286860158',
        display: '+91 92868 60158',
      },
      { name: 'Khushi Yadav', phone: '7217460836', display: '+91 72174 60836' },
    ],
    brochureHref: '/docs/sanchaar-brochure.pdf',
    registerHref: 'https://forms.gle/6RnbJbcr39h3rUw48',
  },
];

export const PAPER_GUIDELINES: GuidelinesData = {
  title: 'Guidelines For Paper Submission',
  items: [
    [
      { strong: 'Language & Submission Format:' },
      ' All papers must be written exclusively in English. Submissions must be in Microsoft Word format (',
      { strong: '.doc' },
      ' or ',
      { strong: '.docx' },
      '). Incomplete submissions will not be considered.',
    ],
    [
      { strong: 'Author Collaboration:' },
      " Teams of up to three authors may submit a paper on any designated subtheme. Papers must include the title, authors' full names, and affiliated institutions.",
    ],
    [
      { strong: 'Paper Content & Word Count:' },
      ' Submissions should be between 2000 to 3000 words, excluding references. Standard abbreviations may be used. All figures, graphs, and tables must be of high quality.',
    ],
    [
      { strong: 'Formatting Requirements:' },
      ' Papers should be formatted using Times New Roman 12-point font, single spacing, with one-inch margins on all sides and standard 8.5x11 inch page dimensions.',
    ],
    [
      { strong: 'Academic Integrity:' },
      ' Papers must be original work and properly cited. Plagiarism will not be tolerated.',
    ],
    [
      { strong: 'Important Date:' },
      ' The last date of paper submission is ',
      { strong: 'November 15, 2026' },
      '.',
    ],
  ],
  cta: {
    heading: 'Conference Template & Forms',
    subheading:
      'Download the template and complete your submission via Google Forms.',
    actions: [
      {
        label: 'Register for Manthan',
        href: 'https://forms.gle/6RnbJbcr39h3rUw48',
        variant: 'primary',
      },
      {
        label: 'Submit Research Paper',
        href: 'https://forms.gle/JZ5s1Binujg3w5mx8',
        variant: 'primary',
      },
      {
        label: 'Download Paper Template',
        href: '/docs/nyc-template.docx',
        variant: 'secondary',
        download: true,
      },
    ],
  },
};

export const CONFERENCE_ACCOMMODATION: GuidelinesData = {
  id: 'accommodation',
  title: 'Accommodation',
  ordered: true,
  items: [
    [
      'Accommodation will be provided from the evening of 11 Jan, 2027 to 13 Jan, 2027.',
    ],
    ['Meals will be provided from 12 Jan, 2027 to 13 Jan, 2027.'],
    [
      'Participants are requested to make their own arrangements for accommodation and meals beyond the aforementioned period.',
    ],
  ],
};

export const CONFERENCE_CONTACT: EventContactData = {
  title: 'Contact Info for Manthan',
  roleHeading: 'Conference Coordinators',
  coordinators: [
    { name: 'Tannu Kalauni', phone: '9058067550', display: '+91 90580 67550' },
    { name: 'Kavya Upadhyay', phone: '9389913527', display: '+91 93899 13527' },
    {
      name: 'Saksham Chhabra',
      phone: '9389801077',
      display: '+91 93898 01077',
    },
  ],
  email: 'iyc.pantnagar@gmail.com',
};
