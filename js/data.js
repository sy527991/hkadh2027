window.PANEL_DATA = {
  conference: 'HKADH2027 International Conference',
  date: 'January 22, 2027',
  timeRange: '09:00 – 10:30',
  title: 'Divergent Models, Shared Entities',
  subtitle: 'Bibliography, Networks, Texts, and Events in East Asian Historical Sources',
  overview:
    'Digital research on East Asian historical sources has largely accumulated in isolated projects. Bibliographic databases, text corpora, prosopographical networks, and event ontologies have each achieved significant results, yet they typically employ disparate identification systems, and connections between layers have depended on case-by-case manual reconciliation. This panel addresses that disconnection, redefining modeling not as a technical appendage to individual research but as a shared architecture making diverse sources and questions mutually interconnectable. The panel is organized around one foundational layer and three lines of application: the first paper establishes as a single Work the entity each institution describes independently, providing an entity vocabulary expressed through persistent URIs; the second takes persons as nodes but asks after their importance through structural position rather than frequency; the third promotes citations and concepts to the status of entities, preserving the stance each citation carries; the fourth establishes events and their procedural sequences, making the process from petition to disposition itself an object of query. The three applications do not repeat a single method. Schemas and queries necessarily diverge according to what one establishes as a node, and placing that divergence side by side is the methodological contribution of this panel. Showing that the difference resolves into connection rather than fragmentation, through shared authority URIs, is our collective aim.',
  sessionGuide: [
    {
      label: 'Format',
      detail: 'Four 15-minute paper presentations separated by a 10-minute break, followed by a 20-minute General Discussion.',
    },
    {
      label: 'Slide Previews',
      detail: 'Each paper card includes an embedded slide deck preview alongside its full abstract.',
    },
    {
      label: 'Multilingual Guestbook & Q&A',
      detail: 'Click any presentation title to open its guestbook. Leave questions or comments in any language — all entries are translated into Korean for the presenters and archived in Google Sheets.',
    },
    {
      label: 'General Discussion',
      detail: 'During the final 20 minutes (10:10–10:30), presenters will select 2–3 questions from the guestbook to answer live. Replies are translated into English, Chinese, and Japanese.',
    },
  ],
  schedule: [
    {
      id: 'paper1',
      type: 'paper',
      navLabel: 'Paper 1',
      time: '09:00 – 09:15',
      duration: '15 min',
      color: 'coral',
      presenter: 'Shin Eunsun',
      paperNumber: 'Paper 1',
      title: 'Remodeling the Rare Book Catalogue: Designing a KOMARC-to-BIBFRAME Transition at the National Library of Korea',
      abstract:
        "Bibliographic catalogue data is where most researchers first encounter classical sources, yet in Korea it remains disconnected from the global linked data environment. A FAIR-principle audit of all 567,212 records in the National Library of Korea's union catalogue of rare books (KORCIS) found not one of the fifteen FAIR sub-criteria fully satisfied: authority record control numbers appear in fewer than one percent of records, and no instance of linkage to VIAF, Wikidata, or LCNAF was identified. This paper reframes the conversion from KOMARC to BIBFRAME 2.0 as the structural step that makes linked open data publication possible, testing it on the Noneo jipju daejeon, compiled under Ming imperial commission as an edition of Zhu Xi's commentaries on the Analects. Exhaustive extraction from KORCIS shows this one work existing as 1,160 records across 70 institutions, three in North America, spanning woodblock, movable-type, and manuscript editions and numerous incomplete sets. It thus makes BIBFRAME's central difficulty visible: the same Work is described independently by each institution, with divergent titles, extents, and edition statements, and no shared identifier connects them. The paper designs a mapping profile for this corpus and shows how the resulting Work, Instance, and Agent entities receive persistent HTTP URIs and are linked outward: Korean national authority identifiers connected to VIAF and Wikidata through owl:sameAs, controlled terms aligned to SKOS, and the model brought into alignment with Europeana EDM and the practices of the National Diet Library of Japan. It thereby establishes work, instance, agent, and authority as an entity vocabulary expressed through linkable URIs: the common foundation the three following papers apply and test in different ways.",
      tags: ['BIBFRAME 2.0', 'KOMARC', 'KORCIS', 'Persistent URIs', 'Linked Open Data'],
    },
    {
      id: 'paper2',
      type: 'paper',
      navLabel: 'Paper 2',
      time: '09:15 – 09:30',
      duration: '15 min',
      color: 'teal',
      presenter: 'Jeong Kyungjin',
      paperNumber: 'Paper 2',
      title: 'Beyond Centrality: Detecting Hidden Ties in Eighteenth-Century Japanese Literati Networks through Integrated Modeling of the Kenkadō nikki and Soyū jūshi',
      abstract:
        "Because early modern Japan lacked state-sponsored public institutions, intellectual exchange necessarily formed around voluntary, non-institutional weak ties. The Kenkadō nikki, left by the Osaka merchant-scholar Kimura Kenkadō, records exchanges with roughly 40,000 individuals, an ego-network dataset that vividly displays this knowledge ecology. Relying solely on frequency-based centrality measures, however, risks overlooking figures whose appearances are few but whose structural role was decisive. Ōta Nanpo, the leading figure of Edo literary circles, is the representative case: he served as the crucial bridge connecting the Edo and Osaka literati networks and left the dialogue collection Soyū jūshi together with Kenkadō, yet his appearances in the diary are infrequent and concentrated in particular periods, so centrality measures fail to register his importance. To overcome this gap between quantitative measures and historical significance, this paper proposes an integrative approach to detecting structural holes, taking Nanpo as the basis for methodological calibration. The diary as a record of action and the dialogue collection as a record of knowledge are integrated into a knowledge graph using TEI markup and RDF, demonstrating how intellectuals circulated knowledge concerning Korea, China, and the wider region beyond regional limits. Nanpo's pattern of participation, marked by low frequency, temporal concentration, and connection to isolated regional hubs, is then extracted as a structural feature vector and applied across the full dataset to search systematically for further hidden ties. Modeling thus serves as an engine of knowledge production rather than visualization, offering a reproducible framework for extensive unstructured historical data.",
      tags: ['Structural Holes', 'TEI & RDF', 'Ego-Network', 'Kenkadō nikki', 'Knowledge Graph'],
    },
    {
      id: 'break',
      type: 'break',
      navLabel: 'Break',
      time: '09:30 – 09:40',
      duration: '10 min',
      color: 'slate',
      title: 'Intermission & Coffee Break',
      description:
        'A 10-minute pause between the first two papers and the second half of the panel. Attendees are invited to browse the slide decks and leave questions or reflections in the Paper 1 and Paper 2 guestbooks.',
    },
    {
      id: 'paper3',
      type: 'paper',
      navLabel: 'Paper 3',
      time: '09:40 – 09:55',
      duration: '15 min',
      color: 'mustard',
      presenter: 'Kim Seoyun',
      paperNumber: 'Paper 3',
      title: 'One Passage, Three Readings: Conceptual Divergence and Citation Structure in Three East Asian Analects Commentaries',
      abstract:
        "East Asian commentary on the Analects accumulated by citing prior commentary and layering interpretation upon it. What a commentator cites and what he rejects reveals the reading he means to establish; citation is material for interpretation before it is a marker of authority. Yet it has been verified only within single commentaries, rarely compared across them as relational data showing how one concept was differently constituted. This paper encodes in TEI the citations mobilized to interpret the junzi in three commentaries: Jeong Yak-yong's Noneo gogeumju (Joseon), Qian Shi's Rongtang sishu guanjian (Southern Song), and Itō Jinsai's Rongo kogi (Japan). The junzi serves as the conceptual axis: it integrates individual virtues within one personality and recurs across all twenty books rather than clustering in a few chapters. All three distance themselves from Zhu Xi's Jizhu in different directions: Jinsai toward a personality of ethical practice, Jeong Yak-yong toward virtue constituted in conduct, Qian Shi by another route out of Cheng-Zhu orthodoxy. Passages annotated by all three form the core layer for detailed encoding, the only tier where readings compare on a single plane; the remainder record only whether commentary exists, making silence itself an object of analysis. The design extends the author's prior citation classification scheme and XML data design for Joseon Analects commentaries from a single tradition to a three-way comparison. TEI P5 is customized through ODD: the interpretive senses of the junzi become independent entities, each citation linked to the reading it supports. Adjudication is held in standoff annotations recording source, canonical coordinates, argumentative function, explicitness, and confidence, since citations often combine inheritance with criticism. Cited figures are aligned to the authority URIs established by the first paper. The nodes here are texts, citations, and concepts rather than persons, and the aim is not centrality but conceptual divergence.",
      tags: ['TEI P5 / ODD', 'Standoff Annotation', 'Analects', 'Citation Entities', 'Junzi'],
    },
    {
      id: 'paper4',
      type: 'paper',
      navLabel: 'Paper 4',
      time: '09:55 – 10:10',
      duration: '15 min',
      color: 'sage',
      presenter: 'Lyu Hyunjung',
      paperNumber: 'Paper 4',
      title: 'Compiling Semantic Data from the Seowondeungrok: Ontology Design for a Procedural Record and Its Application',
      abstract:
        "Joseon academies (seowon) were sites where teaching, learning, and the formation of public opinion took place dynamically, tracing a historical pattern of rapid proliferation and abrupt suppression. They were established and operated within the scholarly authority of particular figures, regional ties, teacher–disciple and lineage relations, and the state's systems of authorization and royal charter. The Seowondeungrok, recorded from 1642 to 1742, is where these relations accumulated in documentary form: a chronologically compiled register of official correspondence. This study compiles its semantic data to grasp that composite content in relational context and surface concrete narratives about individual academies. The paper pursues three research questions. First, it extends an existing ontology designed for the register's petition and policy documents (Lyu 2026) to the full document set, administrative documents included. This expands a dataset previously built around petitionary acts, requests to establish, to obtain a royal charter, to add enshrinement, and to restore or abolish, into one encompassing the administrative processing attached to each, so that the trajectory from petition to subsequent action can be consulted with a single academy as its axis. Second, it applies and compares COMARKUS (De Weerdt et al., 2025) as a precedent in event-centered ontology design, to determine the requirements the Seowondeungrok imposes as a procedural record. It adopts COMARKUS's principle of grouping entities into event units and describing their sequence, while extending it to the register's distinctive structure, in which petition and administrative response unfold at temporal remove from one another. Third, it queries the compiled data to analyze patterns of petition and administrative processing among seventeenth-century academies, reconstructing micro-level cases around individual academies while deriving macro-level chronological and regional patterns across a century.",
      tags: ['Event Ontology', 'Seowondeungrok', 'COMARKUS', 'Procedural Records', 'Joseon Academies'],
    },
    {
      id: 'discussion',
      type: 'discussion',
      navLabel: 'Discussion',
      time: '10:10 – 10:30',
      duration: '20 min',
      color: 'coral',
      title: 'General Discussion & Selected Q&A',
      description:
        'In the final 20 minutes, all four presenters reconvene to address 2–3 selected questions from the audience guestbooks and synthesize how divergent entity models—bibliographic works, structural network ties, conceptual citations, and procedural events—interconnect through shared authority URIs.',
    },
  ],
};
