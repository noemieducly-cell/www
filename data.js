// ── DIVISION GLOBAL — DATA ──────────────────────────────────────────

const FEATURED_PROJECTS = [
  { client: "Hublot", title: "FW25", slug: "hublot", mobileCrop: true, tags: ["CGI"], role: "VFX", image: "assets/projects/HUBLOT%20-%20FW25/PREVIEW/DUO%20XXL%20FOR%20INSTA%20WITH%20COVER_10.webp", video: "assets/projects/HUBLOT%20-%20FW25/VIDEO/WINTER%20CAMPAIGN%202025%20-%20LS%20-%20LOOP%2004%20-%2016x9_1.mp4", videos: ["assets/projects/HUBLOT%20-%20FW25/VIDEO/WINTER%20CAMPAIGN%202025%20-%20LS%20-%20LOOP%2004%20-%2016x9_1.mp4", "assets/projects/HUBLOT%20-%20FW25/VIDEO/WINTER%20CAMPAIGN%202025%20-%20LS%20-%20LOOP%2002%20-%2016x9_1.mp4", "assets/projects/HUBLOT%20-%20FW25/VIDEO/WINTER%20CAMPAIGN%202025%20-%20LS%20-%20LOOP%2001%20-%2016x9_1.mp4"], year: "2026", description: "Hublot FW25 directed by Nolann Blettner Romain Abboud, produced by Vanta\nDOP Cyan Mariani\nVFX supervisor  Nolann Blettner\nCompositing Jonathan Truong & Noémie Ducly\n3D Generalist  Antoine Danion Valentin Gaubert", wips: ["assets/projects/HUBLOT%20-%20FW25/WIP/WINTER%20CAMPAIGN%202025%20-%20LS%20-%20LOOP%2004%20-%2016x9_1.mp4", "assets/projects/HUBLOT%20-%20FW25/WIP/WINTER%20CAMPAIGN%202025%20-%20LS%20-%20LOOP%2002%20-%2016x9_1.mp4", "assets/projects/HUBLOT%20-%20FW25/WIP/WINTER%20CAMPAIGN%202025%20-%20LS%20-%20LOOP%2001%20-%2016x9_1.mp4"] },
  { client: "Graduation Project", title: "To Make, Pigments", slug: "to-make-pigments", mobileCrop: true, tags: ["Creative Direction"], role: "Creative Direction, CGI", image: "assets/projects/TO%20MAKE%20-%20PIGMENTS/PREVIEW/Still%202026-01-19%20153646_4.4.1.png", video: "assets/projects/TO%20MAKE%20-%20PIGMENTS/VIDEO/tomake_sq08_master_v07.mp4", year: "2025", description: "\"TO MAKE\" is a fictional media project designed to showcase fine craftsmanship through material-led visual experiments.\nHere is some CGI and AI experiments made around pigments. \nCGI by NOEMIE DUCLY, concept with MARIUS GIRAUDET and sound design by BASIL NOORDANUS-CALMELS", wips: ["assets/projects/TO%20MAKE%20-%20PIGMENTS/WIP/PIGMENT_v02_1.jpg", "assets/projects/TO%20MAKE%20-%20PIGMENTS/WIP/Still%202026-01-19%20153646_3.9.jpg", "assets/projects/TO%20MAKE%20-%20PIGMENTS/WIP/Still%202026-01-19%20153646_4.4.jpg", "assets/projects/TO%20MAKE%20-%20PIGMENTS/WIP/Still%202026-01-19%20155215_3.10.jpg", "assets/projects/TO%20MAKE%20-%20PIGMENTS/WIP/Still%202026-01-19%20155334_4.3.jpg", "assets/projects/TO%20MAKE%20-%20PIGMENTS/WIP/Still%202026-01-19%20170706_3.2.jpg", "assets/projects/TO%20MAKE%20-%20PIGMENTS/WIP/tomake_sq08_pigment_cut%204_master_v01.mp4"] },
  { client: "Gymshark", title: "The Pursuit is Endless", slug: "the-pursuit-is-endless", mobileCrop: true, tags: ["CGI"], role: "VFX", image: "assets/projects/the-pursuit-is-endless/PREVIEW/Still%202026-06-14%20235532_1.1.1.webp", video: "assets/projects/GYMSHARK%20-%20THE%20PURSUIT%20IS%20ENDLESS/VIDEO/CBUM-GYMSHARK-FINAL%20INSTA_1.mp4", year: "2026", description: "Directed by Alexis Belhumeur\nFeaturing Chris Bumstead\nProduction Colossale\nExecutive Producer Asmir Pervanić\nDOP Samuel Olaechea\nAgency Newkid\nECD Matthew Donne\nArt Director @thisisrich_\nPost Production Disguys\nPost Producer Émile Sarda\nVFX Supervisor Nolann Blettner\nVFX Artists Jonathan Truong, Antoine Danion, Noémie Ducly\nOffline + Color Samuel Olaechea\nSound and Music Dominic Walther Battista", wips: ["assets/projects/GYMSHARK%20-%20THE%20PURSUIT%20IS%20ENDLESS/WIP/Still%202026-06-14%20235532_1.1.2.webp", "assets/projects/GYMSHARK%20-%20THE%20PURSUIT%20IS%20ENDLESS/WIP/Still%202026-06-14%20235532_1.1.3.webp", "assets/projects/GYMSHARK%20-%20THE%20PURSUIT%20IS%20ENDLESS/WIP/Still%202026-06-14%20235532_1.1.4.webp", "assets/projects/GYMSHARK%20-%20THE%20PURSUIT%20IS%20ENDLESS/WIP/Still%202026-06-14%20235532_1.1.5.webp", "assets/projects/GYMSHARK%20-%20THE%20PURSUIT%20IS%20ENDLESS/WIP/Still%202026-06-14%20235532_1.1.6.webp", "assets/projects/GYMSHARK%20-%20THE%20PURSUIT%20IS%20ENDLESS/WIP/Still%202026-06-14%20235532_1.1.7.webp", "assets/projects/GYMSHARK%20-%20THE%20PURSUIT%20IS%20ENDLESS/WIP/Still%202026-06-14%20235532_1.1.8.webp", "assets/projects/GYMSHARK%20-%20THE%20PURSUIT%20IS%20ENDLESS/WIP/Still%202026-06-14%20235532_1.1.9.webp", "assets/projects/GYMSHARK%20-%20THE%20PURSUIT%20IS%20ENDLESS/WIP/Still%202026-06-14%20235532_1.1.11.webp", "assets/projects/GYMSHARK%20-%20THE%20PURSUIT%20IS%20ENDLESS/WIP/Still%202026-06-14%20235532_1.1.12.webp", "assets/projects/the-pursuit-is-endless/WIP/PREVIEW.webp"] },
  { client: "Graduation Project", title: "To Make, Metal", slug: "to-make-metal", tags: ["Creative Direction"], role: "Creative Direction, CGI", image: "assets/projects/TO%20MAKE%20-%20METAL/PREVIEW/1.png", video: "assets/projects/TO%20MAKE%20-%20METAL/VIDEO/tomake_sq01_METAL_master_v01_1.mp4", year: "2025", description: "\"TO MAKE\" is a fictional media project designed to showcase fine craftsmanship through material-led visual experiments.\nHere is some CGI experiments made around METAL.\nCGI by Noémie Ducly, concept with MARIUS GIRAUDET and sound design by BASIL NOORDANUS-CALMELS", wips: ["assets/projects/TO%20MAKE%20-%20METAL/WIP/1.jpg", "assets/projects/TO%20MAKE%20-%20METAL/WIP/2.jpg", "assets/projects/TO%20MAKE%20-%20METAL/WIP/3.jpg", "assets/projects/TO%20MAKE%20-%20METAL/WIP/5.jpg", "assets/projects/TO%20MAKE%20-%20METAL/WIP/6.jpg", "assets/projects/TO%20MAKE%20-%20METAL/WIP/7.mp4"] },
  { client: "La Fève", title: "2026", slug: "2026", tags: ["CGI"], role: "Cover & VFX", image: "assets/projects/LA%20FÈVE%20-%202026/PREVIEW/Untitled-1%20(1).webp", video: null, vimeoUrl: "https://vimeo.com/1222732006?share=copy&fl=sv&fe=ci#t=0", year: "2026", description: "COVER & VFX for @lafeve7 - 2026, directed by @bleuuuray \nAs part of @disguys_fx, I worked on the mural and LED-screen scenes \n\nArt Direction by @walonestuff\nProduced by @henry.tv\nExecutive Producer @aliamazouz\nProducer @rp300k\nProduction Coordinator @elssm & @aureliane.act\nProduction Assistant @rayane.amarsy\nDOP @at.alia\n1st AD oscar_l.p\n\nCreative Supervisors @nolannblettner @l2onard\nPost-Producer @marcantoinebrouard_\nVFX Artists @noemieducly @phobapt @sebastienfraud @sauveurrrrrrrrrr @jonathan_trg_\n\nEditor: @wileborgne, @wildkuhn\nEditor Assistant: @martin.geley\nColorist: @nico_gautier_colorist", wips: ["assets/projects/LA%20FÈVE%20-%202026/WIP/feve_sq02_sh03_intro_v006_breakdown_EXPORT_1.mp4", "assets/projects/LA%20FÈVE%20-%202026/WIP/slide%204_1.mp4", "assets/projects/LA%20FÈVE%20-%202026/WIP/slide%207_1.mp4", "assets/projects/LA%20FÈVE%20-%202026/WIP/1.webp", "assets/projects/LA%20FÈVE%20-%202026/WIP/Still%202026.webp", "assets/projects/LA%20FÈVE%20-%202026/WIP/Still%202026-08-28%20172350_1.1.2.webp", "assets/projects/LA%20FÈVE%20-%202026/WIP/Still%202026-08-28%20172350_1.1.22.webp", "assets/projects/LA%20FÈVE%20-%202026/WIP/Untitled-1%20(1).webp"] },
  { client: "Graduation Project", title: "To Make, Minerals", slug: "to-make-minerals", tags: ["Creative Direction"], role: "Creative Direction, CGI", image: "assets/projects/TO%20MAKE%20-%20MINERALS/PREVIEW/Still%202026-01-20%20094819_1.4.1.png", video: "assets/projects/TO%20MAKE%20-%20MINERALS/VIDEO/tomake_pierre_master.mp4", year: "2025", description: "\"TO MAKE\" is a fictional media project designed to showcase fine craftsmanship through material-led visual experiments.\nHere is some CGI experiments made around MINERALS. \nconcept with MARIUS GIRAUDET, CGI by Noémie Ducly and sound design by BASIL NOORDANUS-CALMELS", wips: ["assets/projects/TO%20MAKE%20-%20MINERALS/WIP/2.jpg", "assets/projects/TO%20MAKE%20-%20MINERALS/WIP/3.jpg", "assets/projects/TO%20MAKE%20-%20MINERALS/WIP/8.jpg", "assets/projects/TO%20MAKE%20-%20MINERALS/WIP/10.jpg", "assets/projects/TO%20MAKE%20-%20MINERALS/WIP/11.jpg", "assets/projects/TO%20MAKE%20-%20MINERALS/WIP/12.jpg", "assets/projects/TO%20MAKE%20-%20MINERALS/WIP/Still%202026-01-19%20153646_2.4.jpg", "assets/projects/TO%20MAKE%20-%20MINERALS/WIP/Still%202026-01-19%20171419_4.1.jpg", "assets/projects/TO%20MAKE%20-%20MINERALS/WIP/Still%202026-01-19%20171440_2.3.jpg", "assets/projects/TO%20MAKE%20-%20MINERALS/WIP/Still%202026-01-20%20094819_1.4.jpg"] },
  { client: "Asap Rocky", title: "SWAT TEAM", slug: "swat-team", homepage: false, tags: ["CGI"], role: "VFX artist", image: "assets/projects/ASAP%20ROCKY%20-%20SWAT%20TEAM/PREVIEW/Still%202026-11-11%20181016_1.2.3.webp", video: null, vimeoUrl: "https://vimeo.com/1238276721", year: "2026", description: "VFX for @asaprocky - SWAT TEAM, directed by @asaprocky & @arnauderoudilhe\n\nProduction Company @frenzyparis\nExecutive Producers @stan_bearthym, Elsa Rakotoson\nCreative Director @robertgallardo\n\nPost Production by @disguys_fx\nPost Producer @emile.sarda\nVFX Supervisor @nolannblettner\nEditors @sellem.mp4 @manuel_coutant @arnauderoudilhe\nColorist @nico_gautier_colorist\nVFX Artists @noemieducly @nolannblettner\n3D Animator @youenbouley\nSound Effects @lacuisineprod Guillaume Samot, Jerome Hatchel\nSound Effects Mix Olivier Vehert", wips: ["assets/projects/ASAP%20ROCKY%20-%20SWAT%20TEAM/WIP/post_rocky_08.mp4", "assets/projects/ASAP%20ROCKY%20-%20SWAT%20TEAM/WIP/post_rocky_06.mp4", "assets/projects/ASAP%20ROCKY%20-%20SWAT%20TEAM/WIP/post_rocky_05.mp4", "assets/projects/ASAP%20ROCKY%20-%20SWAT%20TEAM/WIP/post_rocky_04.mp4", "assets/projects/ASAP%20ROCKY%20-%20SWAT%20TEAM/WIP/post_rocky_03.mp4", "assets/projects/ASAP%20ROCKY%20-%20SWAT%20TEAM/WIP/post_rocky_02.mp4", "assets/projects/ASAP%20ROCKY%20-%20SWAT%20TEAM/WIP/post_rocky_01.mp4", "assets/projects/ASAP%20ROCKY%20-%20SWAT%20TEAM/WIP/Playblast.mp4"] },
  { client: "Views", title: "La Fève", slug: "la-feve", mobileCrop: "right", tags: ["Creative Direction", "CGI"], role: "CGI & creative direction", image: "assets/projects/VIEWS%20-%20LA%20FÈVE/PREVIEW/04.webp", video: null, year: "2026", description: "Photographe : Nolann Blettner\nInterview : Brice Bosavie\nDirection artistique : Iris Gonzales et Naël Gadacha\nGraphisme : Naël Gadacha\nCGI & creative directors : Noémie Ducly, Léonard Mariotte, Roy Foo Tam Fong\nCGI dept : Disguys FX\nStyliste : Daniel Manene Mayakala, Rudy Ghapa\nProduction : Vanta\nProducteur : Marc-Antoine Brouard\nLine producer : Eloïse Grebil\nDirectrice de production : Ilona Rzepecki\nChargée de production : Pauline Sarlande\nAssistant de production : Louis Boussard\nAssistant Lumière : Max Chollet\nDigit : Théo Hagege\nMakeup : Laureen Pilot\nHair : Enezia Abordo", wips: ["assets/projects/VIEWS%20-%20LA%20FÈVE/WIP/01.webp", "assets/projects/VIEWS%20-%20LA%20FÈVE/WIP/02.webp", "assets/projects/VIEWS%20-%20LA%20FÈVE/WIP/03.webp", "assets/projects/VIEWS%20-%20LA%20FÈVE/WIP/04.webp", "assets/projects/VIEWS%20-%20LA%20FÈVE/WIP/05.webp", "assets/projects/VIEWS%20-%20LA%20FÈVE/WIP/06.webp", "assets/projects/VIEWS%20-%20LA%20FÈVE/WIP/07.webp", "assets/projects/VIEWS%20-%20LA%20FÈVE/WIP/08.webp", "assets/projects/VIEWS%20-%20LA%20FÈVE/WIP/09.webp", "assets/projects/VIEWS%20-%20LA%20FÈVE/WIP/10.webp", "assets/projects/VIEWS%20-%20LA%20FÈVE/WIP/11.webp"] },
  { client: "Graduation Project", title: "To Make, Wood", slug: "to-make-wood", tags: ["Creative Direction"], role: "Creative Direction, CGI", image: "assets/projects/TO%20MAKE%20-%20WOOD/PREVIEW/Still%202026-01-19%20153646_3.1.1.png", video: "assets/projects/TO%20MAKE%20-%20WOOD/VIDEO/tomake_bois_1.mp4", year: "2025", description: "\"TO MAKE\" is a fictional media project designed to showcase fine craftsmanship through material-led visual experiments.\nHere is some CGI and AI experiments made around WOOD. \nconcept with MARIUS GIRAUDET, CGI by NOEMIE DUCLY and sound design by BASIL NOORDANUS-CALMELS", wips: ["assets/projects/TO%20MAKE%20-%20WOOD/WIP/Still%202026-01-19%20153646_2.1.jpg", "assets/projects/TO%20MAKE%20-%20WOOD/WIP/Still%202026-01-19%20153646_2.2.jpg", "assets/projects/TO%20MAKE%20-%20WOOD/WIP/Still%202026-01-19%20153646_3.1.jpg", "assets/projects/TO%20MAKE%20-%20WOOD/WIP/Still%202026-01-19%20155842_3.2.jpg", "assets/projects/TO%20MAKE%20-%20WOOD/WIP/Still%202026-01-19%20161520_2.5.jpg"] },
  { client: "YVNNIS, So La Lune", title: "Mal Aimés", slug: "mal-aimes", tags: ["CGI"], role: "VFX, CGI", image: "assets/projects/YVNNIS%20AND%20SO%20LA%20LUNE%20-%20MAL%20AIMES/PREVIEW/MAL_AIMES_GRADE_prores%20v2.00_01_32_23.Still006.jpg", video: null, vimeoUrl: "https://vimeo.com/1154316162", year: "2025", description: "Music video for Yvnnis and So La Lune\nDirected by Nolann Blettner\nCreative Direction : Roy Foo Tam Fong, Léonard Mariotte\nPost-production : DISGUYS\nVFX Supervision : Léonard Mariotte\nCG Generalist : @yass.vfx @antoinedanion @noemieducly & @thomasunderinspo", wips: ["assets/projects/YVNNIS%20AND%20SO%20LA%20LUNE%20-%20MAL%20AIMES/WIP/0.jpg","assets/projects/YVNNIS%20AND%20SO%20LA%20LUNE%20-%20MAL%20AIMES/WIP/1.jpg","assets/projects/YVNNIS%20AND%20SO%20LA%20LUNE%20-%20MAL%20AIMES/WIP/2.jpg","assets/projects/YVNNIS%20AND%20SO%20LA%20LUNE%20-%20MAL%20AIMES/WIP/4.jpg","assets/projects/YVNNIS%20AND%20SO%20LA%20LUNE%20-%20MAL%20AIMES/WIP/5.mp4","assets/projects/YVNNIS%20AND%20SO%20LA%20LUNE%20-%20MAL%20AIMES/WIP/6.jpg","assets/projects/YVNNIS%20AND%20SO%20LA%20LUNE%20-%20MAL%20AIMES/WIP/7.jpg","assets/projects/YVNNIS%20AND%20SO%20LA%20LUNE%20-%20MAL%20AIMES/WIP/8.mp4","assets/projects/YVNNIS%20AND%20SO%20LA%20LUNE%20-%20MAL%20AIMES/WIP/10.jpg","assets/projects/YVNNIS%20AND%20SO%20LA%20LUNE%20-%20MAL%20AIMES/WIP/11.jpg"] },
  { client: "Jolagreen, Tiakola", title: "Locked Up", slug: "locked-up", tags: ["Creative Direction"], role: "Photography", image: "assets/projects/JOLGREEN%20AND%20TIAKOLA/PREVIEW/Frame%20140.jpg", video: null, slides: ["assets/projects/JOLGREEN%20AND%20TIAKOLA/VIDEO/Frame%2080.jpg","assets/projects/JOLGREEN%20AND%20TIAKOLA/VIDEO/Frame%20100.jpg","assets/projects/JOLGREEN%20AND%20TIAKOLA/VIDEO/Frame%20120.jpg","assets/projects/JOLGREEN%20AND%20TIAKOLA/VIDEO/Frame%20140.jpg"], wipInstant: true, wipRatio: "5/4", wipShuffle: true, year: "2026", description: "Pictures and videos from the set of the 'LOCKED UP' music video, directed by Nolann Blettner, Roy Foo Tam Fong, and L\u00e9onard Mariotte.\nDOP Thomas Cazottes, Stylist Tiakola : @djibbzz, Stylist Jolagreen23 : @yannweber", wipShuffle: true, wips: ["assets/projects/JOLGREEN%20AND%20TIAKOLA/WIP/Frame%206.jpg","assets/projects/JOLGREEN%20AND%20TIAKOLA/WIP/Frame%207.jpg","assets/projects/JOLGREEN%20AND%20TIAKOLA/WIP/Frame%208.jpg","assets/projects/JOLGREEN%20AND%20TIAKOLA/WIP/Frame%2010.jpg","assets/projects/JOLGREEN%20AND%20TIAKOLA/WIP/Frame%2012.jpg","assets/projects/JOLGREEN%20AND%20TIAKOLA/WIP/Frame%2014.jpg","assets/projects/JOLGREEN%20AND%20TIAKOLA/WIP/Frame%2021.jpg","assets/projects/JOLGREEN%20AND%20TIAKOLA/WIP/Frame%2022.jpg","assets/projects/JOLGREEN%20AND%20TIAKOLA/WIP/Frame%2028.jpg","assets/projects/JOLGREEN%20AND%20TIAKOLA/WIP/Frame%2032.jpg","assets/projects/JOLGREEN%20AND%20TIAKOLA/WIP/Frame%2034.jpg","assets/projects/JOLGREEN%20AND%20TIAKOLA/WIP/Frame%2036.jpg","assets/projects/JOLGREEN%20AND%20TIAKOLA/WIP/JOLATIAKO_camescope_edit_video_v01_00000301_1.mp4","assets/projects/JOLGREEN%20AND%20TIAKOLA/WIP/JOLATIAKO_camescope_edit_video_v01_00000651_1.mp4"] },
  { client: "Khali", title: "Happiness", slug: "happiness", homepage: false, homepagePhone: false, tags: ["CGI"], role: "CGI & Post production", image: "assets/projects/KHALI%20-%20HAPPINESS/PREVIEW/cover_khali_3000_SRGB(1).webp", video: null, slides: ["assets/projects/KHALI%20-%20HAPPINESS/SLIDES/cover_khali_3000_SRGB(1).webp", "assets/projects/KHALI%20-%20HAPPINESS/SLIDES/khali_cover_queFigurants%20v2.webp"], year: "2026", description: "CGI & post production for @khaligidilit “Happiness” album cover\n\nPhotography & ad by @nolannblettner\n\nProduced by @vanta\nProducer @marcantoinebrouard_\nLine producer @keskiakiara\n\nArt Direction @brandon.grn @alyasmusic \nMNGMT @nielsixxi, Palmer\n\nPost-production @noemieducly @nolannblettner\nPost-production DEPT @disguys_fx\n\n1st ass light @richardandrestills\n2nd ass light @leonardodenizon\nDigit @przespolewsk.a.rchive\nSet designer @thom_ken_lee\nStylist Khali @koffi.w\nStylist casting @june.lilu @juliettecms\nHair stylist Enezia Straba\nMakeup Artist Flavie Delobbel \nCasting Director @jojocastingdu75\nCasting\nMeziane Lydia, Chaïnez Arfaoui, Camélia Faid, Ibrahima Thiam, Camille Bressand, Beidja Yahiaoui, Jordan Ngassa, Jérémy Ngassa, Clément Bonnier, Sam Tiba, Ugo Versapuech, Shems Hadji, Tidiane, Diallo, Nassim Bouchequif, Habi Rougeyron", wips: ["assets/projects/KHALI%20-%20HAPPINESS/WIP/Layer%200%20copy%204.webp", "assets/projects/KHALI%20-%20HAPPINESS/WIP/Layer%200%20copy%206.webp", "assets/projects/KHALI%20-%20HAPPINESS/WIP/Layer%200%20copy%207.webp", "assets/projects/KHALI%20-%20HAPPINESS/WIP/Layer%200%20copy%2010.webp", "assets/projects/KHALI%20-%20HAPPINESS/WIP/Layer%200%20copy%2017.webp", "assets/projects/KHALI%20-%20HAPPINESS/WIP/Layer%200%20(1).webp", "assets/projects/KHALI%20-%20HAPPINESS/WIP/Layer%200%20copy%202.webp", "assets/projects/KHALI%20-%20HAPPINESS/WIP/Layer%200%20copy%203.webp", "assets/projects/KHALI%20-%20HAPPINESS/WIP/Layer%200%20copy.webp", "assets/projects/KHALI%20-%20HAPPINESS/WIP/khali_cover_queFigurants%20v2.webp"], desktopContain: true },
  { client: "Mugler", title: "Les Exceptions", slug: "les-exceptions",
    mobileCrop: true, tags: ["Creative Direction"], role: "Creative Direction, CGI", image: "assets/projects/MUGLER%20-%20LES%20EXCEPTIONS/PREVIEW/Still%202026-04-17%20015455_1.15.1.jpg", video: "assets/projects/MUGLER%20-%20LES%20EXCEPTIONS/VIDEO/MUGLER_G_CYAN_1_1.mp4", year: "2026", description: "Fictional teaser project inspired by Mugler's fashion show, created for the Les Exceptions fragrance line.\nConcept by NOEMIE DUCLY,  FARIC CHEN, THOMAS DI SCALA.\nCGI by NOEMIE DUCLY & FARIC CHEN\nCompositing & grade by NOEMIE DUCLY\nMusic: Grief Seed by Lili Castiglioni.", wips: ["assets/projects/MUGLER%20-%20LES%20EXCEPTIONS/WIP/Still%202026-04-20%20171241_1.9.1.jpg", "assets/projects/MUGLER%20-%20LES%20EXCEPTIONS/WIP/Still%202026-04-20%20171241_1.11.1.jpg", "assets/projects/MUGLER%20-%20LES%20EXCEPTIONS/WIP/Still%202026-04-20%20171241_2.1.1.jpg", "assets/projects/MUGLER%20-%20LES%20EXCEPTIONS/WIP/Still%202026-04-20%20171241_2.1.2.jpg", "assets/projects/MUGLER%20-%20LES%20EXCEPTIONS/WIP/Still%202026-04-20%20171316_1.1.1.jpg", "assets/projects/MUGLER%20-%20LES%20EXCEPTIONS/WIP/Still%202026-04-20%20171316_1.2.1.jpg", "assets/projects/MUGLER%20-%20LES%20EXCEPTIONS/WIP/Still%202026-04-20%20171316_1.4.1.jpg", "assets/projects/MUGLER%20-%20LES%20EXCEPTIONS/WIP/Still%202026-04-20%20171316_1.5.2.jpg", "assets/projects/MUGLER%20-%20LES%20EXCEPTIONS/WIP/Still%202026-04-20%20171316_1.6.1.jpg", "assets/projects/MUGLER%20-%20LES%20EXCEPTIONS/WIP/Still%202026-04-20%20171316_1.7.1.jpg", "assets/projects/MUGLER%20-%20LES%20EXCEPTIONS/WIP/Still%202026-04-20%20171316_1.8.1.jpg", "assets/projects/MUGLER%20-%20LES%20EXCEPTIONS/WIP/Still%202026-04-20%20171316_1.10.1.jpg", "assets/projects/MUGLER%20-%20LES%20EXCEPTIONS/WIP/Still%202026-04-20%20171331_1.17.1.jpg", "assets/projects/MUGLER%20-%20LES%20EXCEPTIONS/WIP/Still%202026-04-20%20171343_1.17.1.jpg", "assets/projects/MUGLER%20-%20LES%20EXCEPTIONS/WIP/Still%202026-04-20%20171603_1.15.1.jpg", "assets/projects/MUGLER%20-%20LES%20EXCEPTIONS/WIP/Still%202026-04-20%20171727_1.12.2.jpg", "assets/projects/MUGLER%20-%20LES%20EXCEPTIONS/WIP/Still%202026-04-17%2002.jpg", "assets/projects/MUGLER%20-%20LES%20EXCEPTIONS/WIP/Still%202026-04-17%20023154_1.5.1.jpg", "assets/projects/MUGLER%20-%20LES%20EXCEPTIONS/WIP/Still%202026-04-17%20023154_1.14.2.jpg", "assets/projects/MUGLER%20-%20LES%20EXCEPTIONS/WIP/Still%202026-04-17%20023154_1.14.3.jpg"] },
  { client: "Graduation Project", title: "To Make, Prints", slug: "to-make-prints", tags: ["Creative Direction"], role: "Graphic Design", image: "assets/projects/TO%20MAKE%20-%20PRINTS/PREVIEW/1.jpg", video: null, year: "2025", description: "\"TO MAKE\" is a fictional media project designed to showcase fine craftsmanship through material-led visual experiments.\n\nA SERIE OF PRINTS CREATED FOR « TO MAKE ».\nBook, 280 × 353 mm, 116 pages\n16 cards, 148 x 105 mm, 75 copies\n\nCGI and graphic design by NOEMIE DUCLY\nConcept and writing with MARIUS GIRAUDET\nBook and cards design by me", wips: ["assets/projects/TO%20MAKE%20-%20PRINTS/WIP/1.jpg", "assets/projects/TO%20MAKE%20-%20PRINTS/WIP/2.jpg", "assets/projects/TO%20MAKE%20-%20PRINTS/WIP/3.jpg", "assets/projects/TO%20MAKE%20-%20PRINTS/WIP/4.jpg", "assets/projects/TO%20MAKE%20-%20PRINTS/WIP/5.jpg", "assets/projects/TO%20MAKE%20-%20PRINTS/WIP/6.jpg", "assets/projects/TO%20MAKE%20-%20PRINTS/WIP/7.jpg", "assets/projects/TO%20MAKE%20-%20PRINTS/WIP/7aaaaa.jpg", "assets/projects/TO%20MAKE%20-%20PRINTS/WIP/9.jpg", "assets/projects/TO%20MAKE%20-%20PRINTS/WIP/10.jpg", "assets/projects/TO%20MAKE%20-%20PRINTS/WIP/12.jpg", "assets/projects/TO%20MAKE%20-%20PRINTS/WIP/A.jpg", "assets/projects/TO%20MAKE%20-%20PRINTS/WIP/B.jpg"] }
];

// Projets retirés du site (gérés par le portfolio manager)
const ARCHIVED_PROJECTS = [
  { client: "Undercover, Salomon, Footlocker", title: "Off The Room 2", slug: "off-the-room-2", mobileCrop: true, homepage: false, tags: ["CGI"], role: "Motion Design, CGI", image: "assets/projects/OFF%20THE%20ROOM/PREVIEW/PROJET%20J.png", video: "assets/projects/OFF%20THE%20ROOM/VIDEO/FISHEYE%20DJ11_1.mp4", videos: ["assets/projects/OFF%20THE%20ROOM/VIDEO/FISHEYE%20DJ11_1.mp4", "assets/projects/OFF%20THE%20ROOM/VIDEO/LARGE%20H%20DJ11_2.mp4"], year: "2025", description: "Undercover powered by Salomon & Footlocker, 270° MOTION VISUALS\nAD @call.coal @alyasmusic @mickael.azules, directed by @stubroy,\nMotion graphics, CGI made with DISGUYS", wips: ["assets/projects/OFF%20THE%20ROOM/WIP/UNDERCOVER%20GAITE%20LYRIQUE_LOOP%20TURN%20SALOMON_003.mp4", "assets/projects/OFF%20THE%20ROOM/WIP/UNDERCOVER_GAITE_MUSEE_bleu_001.mp4", "assets/projects/OFF%20THE%20ROOM/WIP/UNDERCOVER_GAITE_MUSEE_orange_001.mp4", "assets/projects/OFF%20THE%20ROOM/WIP/UNDERCOVER_GAITE_PIECE%20CIRCULAIRE%20LUMINEUSE_bleu_001.mp4", "assets/projects/OFF%20THE%20ROOM/WIP/UNDERCOVER_GAITE_PIECE%20CIRCULAIRE%20LUMINEUSE_cyan_001.mp4", "assets/projects/OFF%20THE%20ROOM/WIP/UNDERCOVER_GAITE_PIECE%20CIRCULAIRE%20LUMINEUSE_rose_001.mp4", "assets/projects/OFF%20THE%20ROOM/WIP/UNDERCOVER_GAITE_TUNNEL%20LIGHT%2002_001_1.mp4", "assets/projects/OFF%20THE%20ROOM/WIP/UNDERCOVER_GAITE_TUNNEL%20LIGHT%2002_002_1.mp4", "assets/projects/OFF%20THE%20ROOM/WIP/UNDERCOVER_GAITE_TUNNEL%20LIGHT%2003_002_1.mp4", "assets/projects/OFF%20THE%20ROOM/WIP/UNDERCOVER_GAITE_TUNNEL%20LIGHT%2003_003_1.mp4", "assets/projects/OFF%20THE%20ROOM/WIP/UNDERCOVER_GAITE_TUNNEL%20LIGHT_003_1.mp4", "assets/projects/OFF%20THE%20ROOM/WIP/UNDERCOVER_GAITE_TUNNEL%20LIGHT_green_003_1.mp4"] },
{ client: "Van Rysel", title: "RCR G2", slug: "rcr-g2", homepage: false, tags: ["CGI"], role: "Previz", image: "assets/projects/VAN%20RYSEL%20-%20RCR%20G2/PREVIEW/cover%20van%20rysel.webp", video: "assets/projects/VAN%20RYSEL%20-%20RCR%20G2/VIDEO/VR%20-%20INSTAGRAM%20OPT3_1.mp4", year: "2026", description: "DIRECTED BY @wwwesh.studio\nPRODUCTION BY @wwwesh.studio\nDOP @theo_gely\nCYCLIST @paul__wrt\nSHOT IN TOZER, TUNISIA.\n\nPRODUCTION SERVICE @216plus_\nEP @neil.attia & @elias._________________\nLINE PRODUCER @mokhtar_ladhari\n1ST AD @shah_nez\n1ST AC @houssem_ayada\n2ND AC @anas_chatty\n3RD AC Bediss Fennira\n\nGAFFER @zemninour\nELECTRICIAN @ameur.wajih\nKEY GRIP @revolart_drop\nGRIP @ghaith.jebri\nGRIP Anis Zayed\nPRODUCTION DESIGNER @m4gh4r4\nSTYLIST @brokeboysbeware\nMUA & HAIR Omar Haddad\nLOCATION MANAGER Tijani Rajhi\nPA Mohamed Ali Salhi\nCAMERA TRUCK @stichlion01, Naoufel Zoubli\nGRIP/LIGHT TRUCK Aziz Dabeba\nDRIVERS Seifedine Ben Ahmed & Noureddine Marzouki\n\nPOST-PRODUCTION BY @disguys_fx\nCREATIVE SUPERVISOR @nolannblettner\nPOST-PRODUCER @emile.sarda\nEDITOR @simon_tristant\nCOLORIST @eudesquittelier\nLEAD COMPOSITING @jonathan_trg_\nFX ARTIST @gregory.bergot\n3D GENERALISTS / COMPOSITING @antoinedanion, @phobapt & @sauveurrrrrrrrrr\nPREVIZ @noemieducly\nSOUND @britmyersprxk" },
];

const DIRECTORS = [
  {
    slug: "alma-de-ricou-and-manon-engel",
    name: "Alma de Ricou & Manon Engel",
    categories: ["Fashion Films", "Photography"],
    tags: ["Film", "Photo"],
    localVideo: "assets/tomake_TEXTILE.mp4",
    projects: [
      { client: "Balenciaga", title: "Campaign 2024", slug: "balenciaga-2024", type: "video", category: "Fashion Films" },
      { client: "Saint Laurent", title: "Short Film", slug: "saint-laurent-short", type: "video", category: "Fashion Films" },
      { client: "Loewe", title: "Editorial", slug: "loewe-editorial", type: "photo", category: "Photography" }
    ]
  },
  {
    slug: "axel-morin",
    name: "Axel Morin",
    categories: ["Commercials", "Music Videos"],
    tags: ["Film"],
    localVideo: "assets/tomake_bois.mp4",
    projects: [
      { client: "Prada", title: "Autumn Winter", slug: "prada-aw", type: "video", category: "Commercials" },
      { client: "Dior", title: "Fragrance", slug: "dior-fragrance", type: "video", category: "Commercials" }
    ]
  },
  {
    slug: "bleunuit",
    name: "Bleunuit",
    categories: ["Music Videos", "Fashion Films"],
    tags: ["Film"],
    localVideo: "assets/tomake_PIGMENTS.mp4",
    projects: [
      { client: "Rosalía", title: "Despechá", slug: "rosalia-despecha", type: "video", category: "Music Videos" },
      { client: "Christine and the Queens", title: "To Be Honest", slug: "catq-to-be-honest", type: "video", category: "Music Videos" }
    ]
  },
  {
    slug: "daniel-sannwald",
    name: "Daniel Sannwald",
    categories: ["Fashion Films", "Photography", "Music Videos"],
    tags: ["Film", "Photo"],
    localVideo: "assets/tomake_PIERRE.mp4",
    projects: [
      { client: "Alexander McQueen", title: "Campaign", slug: "mcqueen-campaign", type: "photo", category: "Photography" },
      { client: "Beyoncé", title: "Music Video", slug: "beyonce-mv", type: "video", category: "Music Videos" },
      { client: "Mugler", title: "Fashion Film", slug: "mugler-film", type: "video", category: "Fashion Films" }
    ]
  },
  {
    slug: "dorothea-sing-zhang",
    name: "Dorothea Sing Zhang",
    categories: ["Commercials", "Fashion Films"],
    tags: ["Film"],
    localVideo: "assets/tomake_bois.mp4",
    projects: [
      { client: "Hermès", title: "Spring Collection", slug: "hermes-spring", type: "video", category: "Fashion Films" },
      { client: "Louis Vuitton", title: "Campaign", slug: "lv-campaign", type: "video", category: "Commercials" }
    ]
  },
  {
    slug: "francois-rousselet",
    name: "François Rousselet",
    categories: ["Commercials", "Music Videos"],
    tags: ["Film"],
    previewVideo: "https://datamanagement.gosimian.com/assets/videos/FRO_Preview-MacBook-Pro-_Best-Performance-Yet.mp4",
    localVideo: "assets/tomake_PIERRE.mp4",
    projects: [
      { client: "MacBook Pro", title: "Best Performance Yet", slug: "macbook-pro-best-performance-yet", type: "video", category: "Commercials" },
      { client: "Coca-Cola × Star Wars", title: "The Collab", slug: "coca-cola-star-wars", type: "video", category: "Commercials" },
      { client: "NFL × Accenture", title: "The Pass", slug: "the-pass", type: "video", category: "Commercials" },
      { client: "Pharrell Williams ft. 21 Savage, Tyler, The Creator", title: "Cash In Cash Out", slug: "cash-in-cash-out", type: "video", category: "Music Videos" },
      { client: "Free Nationals, A$AP Rocky & Anderson .Paak", title: "Gangsta", slug: "gangsta", type: "video", category: "Music Videos" },
      { client: "Fila", title: "Campaign", slug: "fila-campaign", type: "video", category: "Commercials" },
      { client: "John Lewis", title: "Christmas", slug: "john-lewis-christmas", type: "video", category: "Commercials" },
      { client: "Diesel", title: "Francesca", slug: "diesel-francesca", type: "video", category: "Commercials" },
      { client: "Nike", title: "Nothing Beats a Londoner", slug: "nike-londoner", type: "video", category: "Commercials" },
      { client: "The Rolling Stones", title: "Angry", slug: "rolling-stones-angry", type: "video", category: "Music Videos" }
    ]
  },
  {
    slug: "gabriel-moses",
    name: "Gabriel Moses",
    categories: ["Commercials", "Music Videos"],
    tags: ["Film"],
    previewVideo: "https://datamanagement.gosimian.com/assets/videos/GMO_Preview-Corteiz-x-New-Era_Unreplaceable.mp4",
    localVideo: "assets/tomake_METAL.mp4",
    projects: [
      { client: "Corteiz × New Era", title: "Unreplaceable", slug: "corteiz-x-new-era-unreplaceable", type: "video", category: "Commercials" },
      { client: "Timberland", title: "Campaign", slug: "timberland", type: "video", category: "Commercials" },
      { client: "Clipse", title: "Chains and Whips", slug: "chains-and-whips", type: "video", category: "Music Videos" },
      { client: "Travis Scott", title: "Music Video", slug: "travis-scott", type: "video", category: "Music Videos" },
      { client: "The Last Hour", title: "Documentary", slug: "the-last-hour", type: "video", category: "Commercials" },
      { client: "Nike", title: "Unveil", slug: "nike-unveil", type: "video", category: "Commercials" },
      { client: "All Day I Dream About Sport", title: "Documentary", slug: "documentary", type: "video", category: "Commercials" },
      { client: "Adidas × Y-3", title: "Campaign", slug: "adidas-y3", type: "video", category: "Commercials" },
      { client: "Byredo", title: "Parfums", slug: "byredo-parfums", type: "video", category: "Commercials" },
      { client: "Little Simz", title: "No Thank You", slug: "little-simz-no-thank-you", type: "video", category: "Music Videos" }
    ]
  },
  {
    slug: "ilya-chemetoff",
    name: "Ilya Chemetoff",
    categories: ["Fashion Films", "Commercials"],
    tags: ["Film"],
    localVideo: "assets/tomake_TEXTILE.mp4",
    projects: [
      { client: "Jacquemus", title: "Le Chiquito", slug: "jacquemus-chiquito", type: "video", category: "Fashion Films" },
      { client: "Sézane", title: "Campaign", slug: "sezane-campaign", type: "video", category: "Commercials" }
    ]
  },
  {
    slug: "lola-raban",
    name: "Lola Raban",
    categories: ["Music Videos", "Fashion Films"],
    tags: ["Film"],
    localVideo: "assets/tomake_bois.mp4",
    projects: [
      { client: "Aya Nakamura", title: "Djadja", slug: "aya-djadja", type: "video", category: "Music Videos" },
      { client: "Coperni", title: "Show Film", slug: "coperni-show", type: "video", category: "Fashion Films" }
    ]
  },
  {
    slug: "marius-gonzalez",
    name: "Marius Gonzalez",
    categories: ["Commercials", "Music Videos"],
    tags: ["Film"],
    localVideo: "assets/tomake_PIERRE.mp4",
    projects: [
      { client: "New Balance", title: "Campaign", slug: "new-balance-campaign", type: "video", category: "Commercials" },
      { client: "Harry Styles", title: "As It Was", slug: "harry-styles-as-it-was", type: "video", category: "Music Videos" }
    ]
  },
  {
    slug: "massimiliano-bomba",
    name: "Massimiliano Bomba",
    categories: ["Commercials", "Fashion Films"],
    tags: ["Film"],
    localVideo: "assets/tomake_PIGMENTS.mp4",
    projects: [
      { client: "Fendi", title: "Campaign", slug: "fendi-campaign", type: "video", category: "Fashion Films" },
      { client: "Bulgari", title: "Jewellery", slug: "bulgari-jewellery", type: "video", category: "Commercials" }
    ]
  },
  {
    slug: "mati-diop",
    name: "Mati Diop",
    categories: ["Fashion Films", "Music Videos"],
    tags: ["Film"],
    localVideo: "assets/tomake_METAL.mp4",
    projects: [
      { client: "Maison Margiela", title: "Artisanal", slug: "margiela-artisanal", type: "video", category: "Fashion Films" },
      { client: "Childish Gambino", title: "This Is America", slug: "childish-gambino-america", type: "video", category: "Music Videos" }
    ]
  },
  {
    slug: "max-siedentopf",
    name: "Max Siedentopf",
    categories: ["Music Videos", "Commercials"],
    tags: ["Film"],
    localVideo: "assets/tomake_PIERRE.mp4",
    projects: [
      { client: "Tame Impala", title: "The Less I Know The Better", slug: "tame-impala", type: "video", category: "Music Videos" },
      { client: "Adidas Originals", title: "Original is Never Finished", slug: "adidas-originals", type: "video", category: "Commercials" }
    ]
  },
  {
    slug: "mrzyk-and-moriceau",
    name: "Mrzyk & Moriceau",
    categories: ["Music Videos", "Fashion Films"],
    tags: ["Film"],
    localVideo: "assets/tomake_bois.mp4",
    projects: [
      { client: "Dua Lipa", title: "Levitating", slug: "dua-lipa-levitating", type: "video", category: "Music Videos" },
      { client: "Kenzo", title: "World", slug: "kenzo-world", type: "video", category: "Fashion Films" }
    ]
  },
  {
    slug: "naghmeh-pour",
    name: "Naghmeh Pour",
    categories: ["Photography", "Fashion Films"],
    tags: ["Photo", "Film"],
    localVideo: "assets/tomake_TEXTILE.mp4",
    projects: [
      { client: "Vogue", title: "Editorial", slug: "vogue-editorial", type: "photo", category: "Photography" },
      { client: "Bottega Veneta", title: "Campaign", slug: "bottega-veneta", type: "photo", category: "Photography" }
    ]
  },
  {
    slug: "og-kids",
    name: "OG Kids",
    categories: ["Music Videos", "Commercials"],
    tags: ["Film"],
    localVideo: "assets/tomake_PIGMENTS.mp4",
    projects: [
      { client: "AWGE", title: "Project", slug: "awge-project", type: "video", category: "Music Videos" },
      { client: "Can-Am", title: "Campaign", slug: "can-am-campaign", type: "video", category: "Commercials" }
    ]
  },
  {
    slug: "sanjay-de-silva",
    name: "Sanjay De Silva",
    categories: ["Commercials", "Music Videos"],
    tags: ["Film"],
    localVideo: "assets/tomake_METAL.mp4",
    projects: [
      { client: "Bonnie Banane", title: "Music Video", slug: "bonnie-banane-mv", type: "video", category: "Music Videos" },
      { client: "Mugler", title: "Campaign", slug: "mugler-campaign", type: "video", category: "Commercials" }
    ]
  },
  {
    slug: "simon-cahn",
    name: "Simon Cahn",
    categories: ["Commercials", "Music Videos"],
    tags: ["Film"],
    localVideo: "assets/tomake_bois.mp4",
    projects: [
      { client: "Fontaines D.C.", title: "Music Video", slug: "fontaines-dc", type: "video", category: "Music Videos" },
      { client: "New York City Ballet", title: "Campaign", slug: "nycb-campaign", type: "video", category: "Commercials" }
    ]
  },
  {
    slug: "thibaut-grevet",
    name: "Thibaut Grevet",
    categories: ["Commercials", "Fashion Films", "Photography"],
    tags: ["Film", "Photo"],
    localVideo: "assets/tomake_PIERRE.mp4",
    projects: [
      { client: "Nike × Travis Scott", title: "Field Jaxx", slug: "field-jaxx", type: "photo", category: "Photography" },
      { client: "Hermès", title: "Spring Summer", slug: "hermes-ss", type: "video", category: "Fashion Films" },
      { client: "Adidas", title: "Campaign", slug: "adidas-campaign", type: "video", category: "Commercials" }
    ]
  },
  {
    slug: "torso",
    name: "Torso",
    categories: ["Music Videos", "Fashion Films"],
    tags: ["Film"],
    localVideo: "assets/tomake_TEXTILE.mp4",
    projects: [
      { client: "Disclosure", title: "Music Video", slug: "disclosure-mv", type: "video", category: "Music Videos" },
      { client: "Valentino", title: "Campaign", slug: "valentino-campaign", type: "video", category: "Fashion Films" }
    ]
  }
];

const HOMEPAGE = {
  featuredProject: {
    director: "Gabriel Moses",
    client: "Nike",
    previewVideo: "https://datamanagement.gosimian.com/assets/videos/GMO_Preview-Nike_Unveil.mp4",
    localVideo: "assets/tomake_METAL.mp4",
    slug: "nike-unveil",
    directorSlug: "gabriel-moses"
  },
  clientTicker: [
    "Nike", "Hermès", "MacBook Pro", "Maison Margiela", "Adidas Originals",
    "Harry Styles", "New Balance", "Mugler", "Bonnie Banane", "Coperni",
    "New York City Ballet", "Fontaines D.C.", "Coca-Cola × Star Wars",
    "AWGE", "Can-Am", "NFL × Accenture", "Travis Scott", "Dior",
    "Jacquemus", "Valentino", "Byredo", "Little Simz", "Kenzo", "Fila"
  ]
};

const AWARDS = [
  {
    festival: "D&AD",
    total: "108",
    unit: "pencils",
    highlight: "7 Black Pencils — Production Company of the Year 2014, 2016, 2021–2025",
    projects: [
      { title: "Nike — Air Jordan × Travis Scott", description: "Yellow Pencil in Sound Design & Use of Music · Wood Pencil in Cinematography for Fashion Film", slug: "air-jordan-x-travis-scott" },
      { title: "Pharrell Williams — Cash In Cash Out", description: "Yellow Pencil in Music Video Direction", slug: "cash-in-cash-out" },
      { title: "MacBook Pro — Best Performance Yet", description: "Wood Pencil in Direction for Commercials", slug: "macbook-pro-best-performance-yet" },
      { title: "Little Simz — No Thank You", description: "Graphite Pencil in Music Video", slug: "little-simz-no-thank-you" }
    ]
  },
  {
    festival: "CDA",
    total: "188",
    unit: "awards",
    highlight: "Most Awarded Production Company at French Art Directors Club 2025",
    projects: [
      { title: "Hermès — Spring Collection", description: "Or — Meilleure Direction Artistique", slug: "hermes-spring" },
      { title: "Jacquemus — Le Chiquito", description: "Argent — Film de Mode", slug: "jacquemus-chiquito" },
      { title: "Fontaines D.C. — Music Video", description: "Bronze — Clip Musical", slug: "fontaines-dc" }
    ]
  },
  {
    festival: "Cannes Lions",
    total: "27",
    unit: "lions",
    highlight: "8 Gold Lions",
    projects: [
      { title: "NFL × Accenture — The Pass", description: "Gold Lion — Film Craft", slug: "the-pass" },
      { title: "Coca-Cola × Star Wars", description: "Silver Lion — Film", slug: "coca-cola-star-wars" },
      { title: "Nike — Unveil", description: "Bronze Lion — Sport", slug: "nike-unveil" }
    ]
  },
  {
    festival: "UKMVA",
    total: "26",
    unit: "awards",
    highlight: "Production Company of the Year 2022",
    projects: [
      { title: "Little Simz — No Thank You", description: "Best R&B / Soul Video", slug: "little-simz-no-thank-you" },
      { title: "Rolling Stones — Angry", description: "Best Rock Video", slug: "rolling-stones-angry" }
    ]
  },
  {
    festival: "AICP",
    total: "5",
    unit: "awards",
    highlight: "Since 2022",
    projects: [
      { title: "MacBook Pro — Best Performance Yet", description: "Direction", slug: "macbook-pro-best-performance-yet" }
    ]
  },
  {
    festival: "CICLOPE",
    total: "24",
    unit: "awards",
    highlight: "2 Grand Prix (2022, 2023)",
    projects: [
      { title: "Pharrell Williams — Cash In Cash Out", description: "Grand Prix — Music Videos", slug: "cash-in-cash-out" },
      { title: "Little Simz — No Thank You", description: "Grand Prix — Music Videos", slug: "little-simz-no-thank-you" }
    ]
  },
  {
    festival: "MTV VMAs",
    total: "2",
    unit: "moonmen",
    highlight: "2 Moonmen",
    projects: [
      { title: "Corteiz × New Era — Unreplaceable", description: "Best Cinematography", slug: "corteiz-x-new-era-unreplaceable" }
    ]
  }
];

const CONTACT = {
  intro: "Paris-based Creative director and VFX artist.<br>Sometimes exploring photography, video and graphic design.",
  inquiries: [
    { label: "General Inquiries", email: "noemie.ducly@gmail.com" },
    { label: "Instagram", email: "@noemieducly" },
    { label: "Location", email: "Paris, France" }
  ],
  team: [
    {
      section: "Founders & Direction",
      members: [
        { role: "Founder | CEO", name: "Arno Moria" },
        { role: "Founder | MD / EP", name: "Jules de Chateleux" },
        { role: "VP | Fashion & Luxury", name: "Gwendoline Victoria" },
        { role: "MD / EP | America", name: "Jacq Wilkinson" },
        { role: "MD / EP | UK", name: "Elena Argiros" },
        { role: "MD / EP | APAC", name: "Genevieve Triquet" }
      ]
    },
    {
      section: "Production",
      members: [
        { role: "Executive Producers", name: "Andréa Dagourou, Charlotte Lepot, Evan Djenki, Hugo Marcel, Morgan Benson-Taylor, Mounia Mebarki, Smith, Théo Gall, Valentine Gomes-Ferenczi" },
        { role: "Head of Production", name: "Aurélie Bruneau" },
        { role: "Producers", name: "Alice Wills, Ernest Bouvier" },
        { role: "Line Producers", name: "Mateo Murga, Mathilde Hamart" },
        { role: "Photo Agent", name: "Lara Abdessalem" },
        { role: "Senior Project Manager", name: "Anne-Sophie Dujon" },
        { role: "Photo Producer", name: "Morgane Tayeau" }
      ]
    },
    {
      section: "Administration & Sales",
      members: [
        { role: "Office Managers", name: "Nathalie Catanzano, Rachel Ganachaud" },
        { role: "Sales — West Coast", name: "Steven Monkarsh, Irma Rodriguez" },
        { role: "Sales — East Coast", name: "Jonathan Jakubowicz, Alex Corn" }
      ]
    }
  ],
  offices: [
    { city: "Paris", address: "27, rue Michel Le Comte", postcode: "75003 Paris" }
  ],
  socials: [
    { label: "Instagram", url: "https://www.instagram.com/noemieducly/" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/noémie-ducly-505863205" }
  ],
  global: [
    { label: "Internships", email: "internships@division.global" },
    { label: "Contact Us", email: "hello@division.global" }
  ]
};

const REGIONS = [
  { code: "US", label: "US", url: "#", current: true },
  { code: "NL", label: "NL", url: "#" },
  { code: "APAC", label: "APAC", url: "#" },
  { code: "FR", label: "FR", url: "#" },
  { code: "UK", label: "UK", url: "#" }
];

function getDirector(slug) {
  return DIRECTORS.find(d => d.slug === slug) || null;
}

function getProject(slug) {
  for (const director of DIRECTORS) {
    const project = director.projects.find(p => p.slug === slug);
    if (project) return { director, project };
  }
  return null;
}
