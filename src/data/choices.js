// Translation choices: Greek words where turning them into English takes a judgment call that
// shapes doctrine or practice. Each word gets a ◆ in the text and a card in the evidence panel.
//   strongs: the Strong's numbers this applies to
//   example: a passage to show it in (defaults to the first of `where`)
//   where:   optional places it applies ([book slug] or [book slug, chapter] or [slug, chapter, verse]);
//            without it, every occurrence
//   options: common English renderings, from more literal to more interpretive
//   why:     a short, neutral note on what's at stake
//   sources: scholarship from more than one side
// DRAFTS for review: wording and sources should be checked before these go live.

export const CHOICES = [
  {
    id: 'doulos', example: ['1-corinthians', 7, 21], strongs: ['1401'], word: 'δοῦλος',
    range: 'A slave: a person owned by another.',
    options: ['slave', 'bondservant', 'servant'],
    why: '“Servant” suggests someone employed who could leave; the Greek describes a person owned by another. Older English Bibles usually softened it, which changes how passages about slavery, and Paul calling himself a “slave of Christ,” come across.',
    sources: ['Murray J. Harris, Slave of Christ (IVP, 1999)', 'Jennifer A. Glancy, Slavery in Early Christianity (Oxford, 2002)'],
  },
  {
    id: 'parthenos-mt', strongs: ['3933'], where: [['matthew', 1, 23]], word: 'παρθένος',
    range: 'A virgin; more broadly, a young unmarried woman.',
    options: ['virgin', 'young woman'],
    why: 'Matthew quotes Isaiah 7:14 from the Greek Septuagint, which used parthenos. The Hebrew of Isaiah has ʿalmah, “young woman,” which doesn’t by itself mean a virgin. How much weight the quotation can bear depends on which text you start from.',
    sources: ['Raymond E. Brown, The Birth of the Messiah (Doubleday, updated ed. 1993)', 'Craig S. Keener, A Commentary on the Gospel of Matthew (Eerdmans, 1999)'],
  },
  {
    id: 'gehenna', example: ['matthew', 5, 22], strongs: ['1067'], word: 'γέεννα',
    range: 'Gehenna, the Valley of Hinnom outside Jerusalem, used as an image of judgment.',
    options: ['Gehenna', 'hell'],
    why: '“Hell” brings later ideas of endless torment with it; Gehenna is a real place name that Jesus uses as an image. Readers disagree on whether it points to eternal punishment or to destruction.',
    sources: ['Edward W. Fudge and Robert A. Peterson, Two Views of Hell (IVP, 2000)', 'Bart D. Ehrman, Heaven and Hell (Simon & Schuster, 2020)'],
  },
  {
    id: 'hades', example: ['matthew', 16, 18], strongs: ['86'], word: 'ᾅδης',
    range: 'Hades, the realm of the dead (the Greek counterpart of the Hebrew Sheol).',
    options: ['Hades', 'the grave', 'hell'],
    why: 'The King James Version translates both Hades and Gehenna as “hell,” merging the place of all the dead with a place of punishment. Most modern translations keep them apart.',
    sources: ['Edward W. Fudge and Robert A. Peterson, Two Views of Hell (IVP, 2000)', 'Richard Bauckham, The Fate of the Dead (Brill, 1998)'],
  },
  {
    id: 'tartaroo', example: ['2-peter', 2, 4], strongs: ['5020'], word: 'ταρταρόω',
    range: 'To cast into Tartarus, the deepest underworld prison in Greek myth.',
    options: ['cast into Tartarus', 'cast into hell'],
    why: 'Used only here in the New Testament, a word borrowed from Greek mythology. Translating it “hell” hides where the image comes from.',
    sources: ['Richard Bauckham, Jude, 2 Peter (Word Biblical Commentary, 1983)'],
  },
  {
    id: 'aionios', example: ['matthew', 25, 46], strongs: ['166'], word: 'αἰώνιος',
    range: 'Lasting for an age or ages; belonging to the age to come; eternal.',
    options: ['eternal', 'everlasting', 'of the age to come'],
    why: 'Whether the word means “without end” or “belonging to the coming age” matters for “eternal life” and “eternal punishment” alike, and so for debates about hell.',
    sources: ['Edward W. Fudge and Robert A. Peterson, Two Views of Hell (IVP, 2000)', 'David Bentley Hart, The New Testament: A Translation (Yale, 2017)'],
  },
  {
    id: 'monogenes', example: ['john', 3, 16], strongs: ['3439'], word: 'μονογενής',
    range: 'Only, unique, one of a kind; traditionally “only begotten.”',
    options: ['only begotten', 'one and only', 'unique'],
    why: '“Only begotten” supported the creed’s teaching that the Son is eternally begotten of the Father. Many scholars now read the word as “unique,” while others defend the older sense.',
    sources: ['Dale Moody, “God’s Only Son,” Journal of Biblical Literature 72 (1953)', 'Charles Lee Irons, “A Lexical Defense of the Johannine ‘Only Begotten,’” in Retrieving Eternal Generation (Zondervan, 2017)'],
  },
  {
    id: 'arsenokoites', example: ['1-corinthians', 6, 9], strongs: ['733'], word: 'ἀρσενοκοίτης',
    range: 'A rare compound of “male” and “bed,” first found in Paul.',
    options: ['men who have sex with men', 'homosexuals', 'sodomites', 'abusers of themselves with mankind'],
    why: 'No earlier writer uses the word, so its meaning is reconstructed. Some scholars read it as all male–male sex, others as exploitative forms such as pederasty or sex trafficking. Translations have shifted a good deal over the last century.',
    sources: ['Robert A. J. Gagnon, The Bible and Homosexual Practice (Abingdon, 2001)', 'Dale B. Martin, Sex and the Single Savior (Westminster John Knox, 2006)'],
  },
  {
    id: 'malakos', strongs: ['3120'], where: [['1-corinthians', 6, 9]], word: 'μαλακός',
    range: 'Literally “soft”; used of men thought effeminate or of passive partners.',
    options: ['effeminate', 'men who submit to homosexual acts', 'soft'],
    why: 'In Greek moral writing “softness” covers a wide range of behavior seen as unmanly, not only sex. Paired with the next word, it shapes how the whole list is read.',
    sources: ['Robert A. J. Gagnon, The Bible and Homosexual Practice (Abingdon, 2001)', 'Dale B. Martin, Sex and the Single Savior (Westminster John Knox, 2006)'],
  },
  {
    id: 'diakonos-phoebe', strongs: ['1249'], where: [['romans', 16, 1]], word: 'διάκονος',
    range: 'A servant or minister; also an office in the church, a deacon.',
    options: ['servant', 'deacon', 'minister'],
    why: 'Paul uses the same word for himself and for church officers. Calling Phoebe a “servant” rather than a “deacon” or “minister” changes what roles women held in the earliest churches.',
    sources: ['Douglas J. Moo, The Letter to the Romans (Eerdmans, 2nd ed. 2018)', 'Robert Jewett, Romans (Hermeneia, Fortress, 2007)'],
  },
  {
    id: 'junia', strongs: ['2458'], where: [['romans', 16, 7]], word: 'Ἰουνίαν',
    range: 'Junia, a woman’s name; or Junias, a man’s name not otherwise known.',
    options: ['Junia (a woman)', 'Junias (a man)'],
    why: 'Early Christian writers read Junia as a woman; many later Bibles printed a man’s name. The same verse calls her “outstanding among the apostles” or “well known to the apostles,” and scholars debate which.',
    sources: ['Eldon Jay Epp, Junia: The First Woman Apostle (Fortress, 2005)', 'Michael H. Burer and Daniel B. Wallace, “Was Junia Really an Apostle?” New Testament Studies 47 (2001)'],
  },
  {
    id: 'authenteo', example: ['1-timothy', 2, 12], strongs: ['831'], word: 'αὐθεντέω',
    range: 'A rare verb: to have or exercise authority; in some uses, to domineer.',
    options: ['to have authority over', 'to exercise authority over', 'to usurp authority over', 'to domineer'],
    why: 'It appears only here in the New Testament, in 1 Timothy 2:12 on women teaching. Whether it means ordinary authority or a domineering kind is central to the debate over women in church leadership.',
    sources: ['Andreas J. Köstenberger and Thomas R. Schreiner, eds., Women in the Church (Crossway, 3rd ed. 2016)', 'Linda L. Belleville, “Teaching and Usurping Authority,” in Discovering Biblical Equality (IVP, 2004)'],
  },
  {
    id: 'kephale', strongs: ['2776'], where: [['1-corinthians', 11, 3], ['ephesians', 5, 23]], word: 'κεφαλή',
    range: 'Head; used figuratively for one in authority, or for a source or origin.',
    options: ['head (authority)', 'head (source)'],
    why: '“The husband is the head of the wife” reads very differently if “head” means authority over or source of life. Scholars disagree on which figurative sense Paul intends.',
    sources: ['Wayne Grudem, “The Meaning of Kephalē (‘Head’),” Journal of the Evangelical Theological Society 44 (2001)', 'Philip B. Payne, Man and Woman, One in Christ (Zondervan, 2009)'],
  },
  {
    id: 'pistis-christou', strongs: ['4102'], where: [['galatians', 2, 16], ['romans', 3, 22], ['philippians', 3, 9]], word: 'πίστις Χριστοῦ',
    range: 'The Greek can mean faith in Christ, or the faith (faithfulness) of Christ.',
    options: ['faith in Christ', 'the faithfulness of Christ'],
    why: 'Are people saved through their own faith in Christ, or through Christ’s faithfulness? The Greek allows both, and the choice shapes how these key verses about justification are read.',
    sources: ['Richard B. Hays, The Faith of Jesus Christ (Eerdmans, 2nd ed. 2002)', 'James D. G. Dunn, “Once More, ΠΙΣΤΙΣ ΧΡΙΣΤΟΥ,” in the same volume'],
  },
  {
    id: 'hilasterion', strongs: ['2435'], where: [['romans', 3, 25]], word: 'ἱλαστήριον',
    range: 'A means of atonement; the “mercy seat” on the ark of the covenant.',
    options: ['propitiation', 'expiation', 'sacrifice of atonement', 'mercy seat'],
    why: '“Propitiation” means turning away God’s anger; “expiation” means removing sin. The choice is at the heart of debates about what Jesus’ death accomplished.',
    sources: ['Leon Morris, The Apostolic Preaching of the Cross (Eerdmans, 1955)', 'C. H. Dodd, The Bible and the Greeks (Hodder & Stoughton, 1935)'],
  },
  {
    id: 'sarx', strongs: ['4561'], where: [['romans', 7], ['romans', 8], ['galatians', 5]], word: 'σάρξ',
    range: 'Flesh; the body; human nature; in Paul, human existence turned away from God.',
    options: ['flesh', 'sinful nature', 'human nature'],
    why: 'Some translations render Paul’s “flesh” as “sinful nature,” which reads in a view of human nature as corrupted. Others keep “flesh” and leave the meaning open.',
    sources: ['James D. G. Dunn, The Theology of Paul the Apostle (Eerdmans, 1998)', 'Douglas J. Moo, The Letter to the Romans (Eerdmans, 2nd ed. 2018)'],
  },
  {
    id: 'ioudaioi-john', strongs: ['2453'], where: [['john']], word: 'Ἰουδαῖοι',
    range: 'Jews; Judeans (people of Judea); in John, often the religious authorities.',
    options: ['the Jews', 'the Judeans', 'the Jewish leaders'],
    why: 'John uses “the Jews” for Jesus’ opponents even though Jesus and his followers were Jewish. How it’s translated bears on the Gospel’s role in the history of anti-Judaism.',
    sources: ['Adele Reinhartz, Cast Out of the Covenant (Lexington/Fortress, 2018)', 'Steve Mason, “Jews, Judaeans, Judaizing, Judaism,” Journal for the Study of Judaism 38 (2007)'],
  },
  {
    id: 'ekklesia', example: ['matthew', 16, 18], strongs: ['1577'], word: 'ἐκκλησία',
    range: 'An assembly or gathering; a congregation; later, the church.',
    options: ['assembly', 'congregation', 'church'],
    why: 'The word meant a public gathering of citizens. “Church” brings later ideas of an institution and buildings; William Tyndale’s 1526 translation chose “congregation,” which was part of why it was opposed.',
    sources: ['Paul Trebilco, “Why Did the Early Christians Call Themselves hē ekklēsia?” New Testament Studies 57 (2011)'],
  },
  {
    id: 'porneia-divorce', strongs: ['4202'], where: [['matthew', 5, 32], ['matthew', 19, 9]], word: 'πορνεία',
    range: 'Sexual immorality of various kinds: prostitution, adultery, incest, unlawful marriage.',
    options: ['sexual immorality', 'fornication', 'adultery', 'unlawful marriage'],
    why: 'This is Matthew’s exception to Jesus’ teaching on divorce. How broadly the word is read decides when divorce is allowed.',
    sources: ['Craig S. Keener, …And Marries Another (Hendrickson, 1991)'],
  },
];

const num = (s) => String(Number(String(s ?? '').replace(/\D/g, '')) || '');

// The translation choice (if any) for a Greek word at a place.
export function choiceFor(word, slug, chapter, verse) {
  const n = num(word.s);
  return CHOICES.find((c) => c.strongs.includes(n)
    && (!c.where || c.where.some(([b, ch, v]) => b === slug && (ch == null || ch === chapter) && (v == null || v === verse)))) ?? null;
}

// A passage where each choice can be seen.
export const exampleOf = (c) => c.example ?? c.where?.[0];
