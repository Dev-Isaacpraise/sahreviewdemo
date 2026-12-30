export type Article = {
  id: string
  title: string
  author: string
  affiliation: string
  pages: string
  category: 'current' | 'archive'
  pdf: string
  journalId: string
}

export const articles: Article[] = [
  { id: 'c1', title: 'Conflict Resolution in Nigeria: Drama and Theatre Approach', author: 'Adama, E. M. A.; Inyanda, Samuel', affiliation: '', pages: '5-13', category: 'current', pdf: '/assets/JLLLE%203(1)%20-%20Adama,%20E.%20M.%20A;%20Inyanda,%20Samuel%20(1).pdf', journalId: 'jlle' },
  { id: 'c2', title: 'From Gutter Language to Linguistic Identity: Reframing Nigerian Pidgin as a Communicative Phenomenon', author: 'Christopher Ohinoyi Akonti', affiliation: '', pages: '14-23', category: 'current', pdf: '/assets/JLLLE%203(1)%20-%20Christopher%20Ohinoyi%20Akonti%20(1).pdf', journalId: 'jlle' },
  { id: 'c3', title: 'Impact of Digital Communication in Language Use', author: 'Anastesia Odoma', affiliation: '', pages: '24-31', category: 'current', pdf: '/assets/JLLLE%203(1)%20-%20Anastesia%20Odoma%20(1).pdf', journalId: 'jlle' },
  { id: 'c4', title: 'Evaluation of Islamic Moral Ethics and Virtue: Ibn Khaldun’s Political Thought in Perspective', author: 'Dr. Ibrahim Dauda; Isah Muhammed Kabir; Abubakar Muhammed Rabiu', affiliation: '', pages: '32-41', category: 'current', pdf: '/assets/JLLLE%203(1)%20-%20Dr.Ibrahim%20Dauda;%20Isah%20Muhammed%20Kabir;%20Abubakar%20Muhammed%20Rabiu.PDF', journalId: 'jlle' },
  { id: 'c5', title: 'Features of Renewal in the Poetry of Justice Yunusa Abdullahi', author: 'Muhammed Kabir Isa; Adam Salman Adam', affiliation: '', pages: '42-50', category: 'current', pdf: '/assets/JLLLE%203(1)%20-%20Muhammed%20Kabir%20Isa;%20Adam%20Salman%20Adam%20(1).pdf', journalId: 'jlle' },
  { id: 'c6', title: 'Social Media Language and Formal Writing Proficiency Among Secondary School Students', author: 'Menyanga Dalandi; Usman Ojo Bernard; Sanusi O. Risikat; Afolabi Sunday Austine', affiliation: '', pages: '51-65', category: 'current', pdf: '/assets/JLLLE%203(1)%20-%20Menyanga%20Dalandi;%20Usman%20Ojo%20Bernard%20PhD;%20Sanusi%20O.%20Risikat%20%26%204Afolabi%20Sunday%20Austine%20(1).pdf', journalId: 'jlle' },
  { id: 'c7', title: 'Pragma-Religious Study of Metaphorical Language of Jesus and Its Implications for Biblical Interpretation', author: 'Philemon Ocholi', affiliation: '', pages: '66-76', category: 'current', pdf: '/assets/JLLLE%203(1)%20-%20Philemon%20Ocholi%20(1).pdf', journalId: 'jlle' },
  { id: 'c8', title: 'Impact of Personal Income Tax as a Source of Government Revenue in Kogi State', author: 'Ojo, Florence Bunmi; Awe, Samuel Ogooluwa', affiliation: '', pages: '77-87', category: 'current', pdf: '/assets/JLLLE%203(1)%20-%20Ojo,%20Florence%20Bunmi;%20Awe,%20Samuel%20Ogooluwa%20(1).pdf', journalId: 'jlle' },
  { id: 'c9', title: 'Library Information Management and Internal Control Measures on Budgeting and Finance in Tertiary Institutions in North Centre Nigeria', author: 'Ojo, Florence Bunmi; Okai, Abutu Shehu; Ojo, Christiana Bidemi', affiliation: '', pages: '88-98', category: 'current', pdf: '/assets/JLLLE%203(1)%20-%20Ojo,%20Florence%20Bunmi;%20Okai,%20Abutu%20Shehu%20CLN;%20Ojo,%20Christiana%20Bidemi%20(1).pdf', journalId: 'jlle' },
  { id: 'c10', title: "Perception du public sur l'approvisionnement alternatif en eau domestique dans la métropole de Makurdi", author: 'Joshua Olorundare; Ann Olorundare; Ojotule Noel Ichado', affiliation: '', pages: '99-110', category: 'current', pdf: '/assets/jllle-july-2026-article-10.pdf', journalId: 'jlle' },
  { id: 'c11', title: 'Roles of Indigenous Languages in Education', author: 'Oluseyi Christiana Olugbenga; Kola Reuben Owoniho', affiliation: '', pages: '111-117', category: 'current', pdf: '/assets/JLLLE%203(1)%20-%20Oluseyi%20Christiana%20Olugbenga;%20Kola%20Reuben%20Owoniho%20(1).pdf', journalId: 'jlle' },
  { id: 'c12', title: 'L’Impact de la Méthode Audio-Visuelle sur la Didactique de Français Langue Étrangère', author: 'Helen N. Onoja; Bello Comfort Ebunlomo', affiliation: '', pages: '118-128', category: 'current', pdf: '/assets/JLLLE%203(1)%20-%20Helen%20N.%20Onoja;%20Bello%20Comfort%20Ebunlomo%20(1).pdf', journalId: 'jlle' },
  { id: 'c13', title: 'Impact of Artificial Intelligence in English Learning and Teaching (ELT) in Secondary Schools', author: 'Usman Ojo Bernard; Menyanga Dalandi; Yunusa Shehu; Caroline Oriko', affiliation: '', pages: '129-138', category: 'current', pdf: '/assets/JLLLE%203(1)%20-%20Usman,%20Ojo%20Bernard%20PhD;%20Menyanga,%20Dalandi;%20Yunusa,%20Shehu;%20Caroline%20Oriko%20(1).pdf', journalId: 'jlle' },
  { id: 'c14', title: 'Exploring Artificial Intelligence in Teacher Education: Opportunities and Challenges', author: 'Kola Reuben Owoniho; Oluseyi Christiana Olugbenga', affiliation: '', pages: '139-144', category: 'current', pdf: '/assets/JLLLE%203(1)%20-%20Kola%20Reuben%20Owoniho;%20Oluseyi%20Christiana%20Olugbenga%20(1).pdf', journalId: 'jlle' },
  { id: 'c15', title: 'Assessment of Information Literacy Skills Among Secondary School Learners for Improved Learning Experience in Demonstration Secondary School, K.S.C.O.E., Ankpa', author: 'Ojo, Christiana Bidemi; Okai, Abutu Shehu; Abdullahi Mariam', affiliation: '', pages: '145-158', category: 'current', pdf: '/assets/JLLLE%203(1)%20-%20OJO,%20Christiana%20Bidemi%20(CLN);%20OKAI,%20Abutu%20Shehu%20CLN;%20ABDULLAHI%20Mariam%20(1).pdf', journalId: 'jlle' },
  { id: 'c16', title: 'Indigenous Language as a Solution to Societal/Moral Value and Infrastructural Decadency and Challenges in Nigeria', author: 'Kola Reuben Owoniho', affiliation: '', pages: '159-164', category: 'current', pdf: '/assets/JLLLE%203(1)%20-%20OWONIHO,%20Kola%20Reuben%20(1).pdf', journalId: 'jlle' }
]

