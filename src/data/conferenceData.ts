import type { CompetitionItem, Coordinator, SubthemeItem } from '../types';
import {
  DEADLINES,
  EVENT_DATES,
  FESTIVAL_YEAR,
  VENUE,
} from './siteConfig';

export const CONFERENCE_THEME =
  'Developing the Indian Model of Sustainable and Inclusive Development: Roles and Responsibilities of Indian Youth';

export const CONFERENCE_CONTACT: Coordinator[] = [
  { name: 'Tannu Kalauni', phone: '9058067550' },
  { name: 'Kavya Upadhyay', phone: '9389913527' },
  { name: 'Saksham Chhabra', phone: '9389801077' },
];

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
      { label: 'Dates', value: EVENT_DATES.manthan },
      { label: 'Venue', value: VENUE.short },
      {
        label: 'Registration Deadline',
        value: DEADLINES.manthanCompetitions,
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
            { strong: DEADLINES.manthanCompetitions },
            '.',
          ],
          [
            { strong: 'Round 2 (Final On-Campus Pitch):' },
            ' Shortlisted teams demonstrate solutions practically via a Physical Working Model, Functional Software Prototype, or suitable working format on ',
            { strong: EVENT_DATES.manthan },
            ' at Pantnagar. Each team is allotted 10 minutes to present to the jury.',
          ],
        ],
      },
    ],
    coordinators: [
      { name: 'Akshat Gupta', phone: '8077740419' },
      { name: 'Palak Pandey', phone: '6398038061' },
    ],
    brochureHref: '/docs/samadhan-brochure.pdf',
    registerHref: "https://forms.gle/Ypc5cGX3CqNZ5Dkt8",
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
      { label: 'Dates', value: EVENT_DATES.manthan },
      { label: 'Venue', value: VENUE.short },
      {
        label: 'Registration Deadline',
        value: DEADLINES.manthanCompetitions,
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
      { name: 'Divya Sharma', phone: '9410576650' },
      { name: 'Chirag Bhatia', phone: '6396297772' },
      { name: 'Manthan Sadana', phone: '9837624661' },
    ],
    brochureHref: '/docs/vichaardhara-brochure.pdf',
    registerHref: "https://docs.google.com/forms/d/1vdgZx_B2yisJxSHacn4uNHvmUsERpec6VhizVQZQ0CI/viewform",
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
      { label: 'Dates', value: EVENT_DATES.manthan },
      { label: 'Venue', value: VENUE.short },
      {
        label: 'Registration Deadline',
        value: DEADLINES.manthanCompetitions,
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
    coordinators: [...CONFERENCE_CONTACT].reverse(),
    brochureHref: '/docs/infographic-brochure.pdf',
    registerHref: "https://docs.google.com/forms/d/1dnPJ_kH1mGYJh-PGD9yh3JmRagyA_63yIDO_4-84Lco/viewform",
  },
  {
    id: 'sanchaar',
    pillLabel: 'SANCHAAR (Newsroom Contest)',
    poster: '/img/posters/sanchaar-poster.png',
    posterAlt: 'SANCHAAR: The Newsroom Contest Poster',
    tag: 'Media & Journalism Challenge',
    title: 'SANCHAAR',
    tagline: 'The Newsroom Contest · “Arise, Awake, and Let Your Stories Lead.”',
    description: `SANCHAAR brings the excitement of journalism and media to life where participants take on the roles of reporters, editors, and content creators to become the voice behind the stories. From capturing live moments, crafting compelling articles to creating engaging news videos, experience the world of reporting, editing, and storytelling at the national youth awakening festival YUVA ${FESTIVAL_YEAR}! Includes an exclusive Content Creation Workshop for participants.`,
    meta: [
      { label: 'Dates', value: EVENT_DATES.manthan },
      { label: 'Venue', value: VENUE.short },
      {
        label: 'Registration Deadline',
        value: DEADLINES.manthanCompetitions,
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
              { strong: `11:00 AM on Jan 13, ${FESTIVAL_YEAR}` },
              '.',
            ],
          },
          {
            title: '2. Editorial Desk',
            content: [
              "Prepare news articles covering the day's activities and complete event documentation. Submit ",
              { strong: 'four articles' },
              ' (two 500-word short and two 1000-word long articles) by ',
              { strong: `11:00 AM on Jan 13, ${FESTIVAL_YEAR}` },
              '.',
            ],
          },
          {
            title: '3. Newsroom Studio',
            content: [
              'Produce newsroom-studio style comprehensive video coverage. Submit ',
              { strong: 'one video' },
              ' in .mp4 format of 3 minutes duration by ',
              { strong: `11:00 AM on Jan 13, ${FESTIVAL_YEAR}` },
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
      { name: 'Anshika Goyal', phone: '9286860158' },
      { name: 'Khushi Yadav', phone: '7217460836' },
    ],
    brochureHref: '/docs/sanchaar-brochure.pdf',
    registerHref: "https://docs.google.com/forms/d/1piPDQvzrLRwg8P_GfuwFQUFLCtJrmmSpamf_iYaRF_U/viewform",
  },
];
