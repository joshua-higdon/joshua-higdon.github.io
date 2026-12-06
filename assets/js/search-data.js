// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-cv",
          title: "CV",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/assets/pdf/Higdon_CV_Nov_26.pdf";
          },
        },{id: "nav-publications",
          title: "publications",
          description: "publications by categories in reversed chronological order.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-projects",
          title: "projects",
          description: "This page is a work in progress. More exciting projects to come!",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "nav-teaching",
          title: "teaching",
          description: "Courses taught at the University of Florida organized by course level.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/teaching/";
          },
        },{id: "books-the-godfather",
          title: 'The Godfather',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the_godfather/";
            },},{id: "news-i-just-presented-my-poster-at-quasy-at-syntaxfest-my-research-conducted-with-dr-zoey-liu-and-ma-valeria-pagliai-used-computational-methods-to-analyze-spanish-english-code-switching-in-three-bilingual-corpora-feel-free-to-check-out-our-proceedings-paper-to-learn-more",
          title: 'I just presented my poster at QUASY at SyntaxFest! My research, conducted with...',
          description: "",
          section: "News",},{id: "news-i-am-honored-to-have-received-the-whitney-koonce-memorial-award-a-memorial-award-awarded-to-a-graduate-student-that-has-demonstrated-tenacity-and-kindness-during-their-time-at-the-university-of-florida-at-the-spanish-and-portuguese-studies-awards-ceremony-i-am-incredibly-appreciative-of-the-koonce-family-s-generosity-and-my-department-for-awarding-me-such-a-prestigious-award",
          title: 'I am honored to have received the Whitney Koonce Memorial Award, a memorial...',
          description: "",
          section: "News",},{id: "news-if-you-are-going-to-be-at-bilingualism-forum-2026-you-should-check-out-my-poster-entitled-spanish-heritage-speakers-processing-and-judgments-of-spanish-psychological-verbs-my-poster-presents-pilot-data-from-two-of-my-dissertation-tasks-the-aural-grammaticality-judgment-task-and-the-self-paced-listening-task-special-thanks-to-dr-jorge-valdés-kroff-for-presenting-my-poster-on-my-behalf-if-you-have-any-questions-about-the-poster-please-feel-free-to-email-me",
          title: 'If you are going to be at Bilingualism Forum 2026, you should check...',
          description: "",
          section: "News",},{id: "news-attending-hls-2026-i-hope-that-you-will-attend-my-talk-on-saturday-morning-my-talk-spanish-heritage-speakers-processing-and-judgments-of-spanish-psychological-verbs-presents-pilot-data-from-two-of-my-dissertation-tasks-the-first-task-an-aural-grammaticality-judgment-task-investigates-heritage-speakers-judgments-of-constructions-with-gustar-across-word-orders-and-the-second-task-a-self-paced-listening-task-investigates-how-heritage-speakers-process-verbs-like-preocupar-and-gustar-in-middle-constructions-looking-forward-to-hopefully-seeing-you-there",
          title: 'Attending HLS 2026? I hope that you will attend my talk on Saturday...',
          description: "",
          section: "News",},{id: "news-wonderful-news-i-was-selected-for-a-college-of-liberal-arts-and-sciences-clas-dissertation-fellowship-every-fall-clas-awards-approximately-fifteen-one-semester-dissertation-fellowships-to-deserving-graduate-students-whose-projects-are-judged-by-the-selection-committee-to-be-highly-meritorious-i-am-honored-to-have-won-such-a-competetive-award-this-was-the-first-time-in-many-years-that-there-were-multiple-winners-from-the-spanish-and-portuguese-studies-department-as-my-wonderful-friend-and-colleague-ma-hannah-treadway-also-won-a-clas-dissertation-fellowship-i-am-looking-forward-to-being-able-to-focus-on-my-dissertation-thanks-to-the-generosity-of-the-kemp-family",
          title: 'Wonderful news! I was selected for a College of Liberal Arts and Sciences...',
          description: "",
          section: "News",},{id: "projects-a-corpora-based-analysis-of-directionality-and-part-of-speech-effects-on-spanish-english-code-switching-in-florida-and-texas",
          title: 'A corpora-based analysis of directionality and part of speech effects on Spanish-English code-switching...',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/CS_project/";
            },},{id: "projects-asymmetries-in-l2-spanish-learners-39-processing-of-spanish-english-code-switching",
          title: 'Asymmetries in L2 Spanish learners&amp;#39; processing of Spanish-English code-switching',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/Hannah_project/";
            },},{id: "projects-person-agreement-across-the-preterite-and-present-perfect-tenses-in-spanish-heritage-speakers",
          title: 'Person agreement across the preterite and present perfect tenses in Spanish heritage speakers...',
          description: "Image credit-Baselang",
          section: "Projects",handler: () => {
              window.location.href = "/projects/presperf_project/";
            },},{id: "projects-regularity-effects-on-spanish-heritage-speakers-39-subjunctive-production-and-comprehension",
          title: 'Regularity effects on Spanish heritage speakers&amp;#39; subjunctive production and comprehension',
          description: "Image credit-Spanish Grammar in Context",
          section: "Projects",handler: () => {
              window.location.href = "/projects/subj_project/";
            },},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%6A.%68%69%67%64%6F%6E@%75%66%6C.%65%64%75", "_blank");
        },
      },{
        id: 'social-orcid',
        title: 'ORCID',
        section: 'Socials',
        handler: () => {
          window.open("https://orcid.org/0000-0003-3196-6441", "_blank");
        },
      },{
        id: 'social-osf',
        title: 'Open Science Framework',
        section: 'Socials',
        handler: () => {
          window.open("https://osf.io/z4syn/", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/josh-higdon-61897419b", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
