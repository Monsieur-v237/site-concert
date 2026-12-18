/*
 * KONZERTPROGRAMM – Daten
 * ------------------------------------------------------------------
 * Änderungen in letzter Minute? Nur diese Datei bearbeiten.
 *  - Lied streichen:   den Block { ... }, löschen
 *  - Reihenfolge:      Block verschieben (die Nummern entstehen automatisch)
 *  - Lied hinzufügen:  { titel: "..." },
 *
 * Felder je Lied (alle außer titel freiwillig):
 *  titel    Originaltitel, wird nie übersetzt
 *  namen    [Rolle, Name]-Paare. Rollen stehen in texte.js unter "rollen"
 *  sprache  Schlüssel aus texte.js unter "sprachen"
 *  herkunft Schlüssel aus texte.js unter "laender"
 *  info     kurzer Inhalt in de / en / fr
 *  text     Liedtext (nur gemeinfreie Texte veröffentlichen!)
 */
window.PROGRAMM = {
  teil1: [
    {
      id: "klassik", name: "klassik",
      gruppen: [
        { name: "advent", lieder: [
          { titel: "Aube nouvelle", namen: [["text", "Michel Scouarnec"], ["musik", "Jo Akepsimas"]], sprache: "franzoesisch" },
          { titel: "Vois sur ton chemin", namen: [["musik", "B. Coulais"]], sprache: "franzoesisch" },
          { titel: "Le Seigneur vient", namen: [["textmusik", "Noël Colombier"], ["harm", "Joseph Franck Mpola"]], sprache: "franzoesisch" },
          { titel: "Le grand amour de Dieu", namen: [["textmusik", "Stéphane Sob (Sofoste)"]], sprache: "franzoesisch" }
        ]},
        { name: "weihnachten", lieder: [
          { titel: "Douce nuit", namen: [["text", "R.-P. Barjon"], ["musik", "J. Mohr, F. Gruber (1818)"]], sprache: "franzoesisch",
            info: {
              de: "Stille, heilige Nacht: Alles schläft, nur das heilige Paar wacht über das Kind. Die Hirten erfahren als Erste, dass Christus, der Retter, da ist.",
              en: "Silent, holy night: all is asleep, and only the holy couple keeps watch over the child. The shepherds hear the news that Christ the Saviour is here.",
              fr: "Nuit paisible, nuit sainte ! Tout dort ; seul veille le saint couple, et l’Enfant repose dans une paix céleste. Les bergers apprennent la nouvelle : le Christ Sauveur est là." } },
          { titel: "How great thou art", namen: [["musiktext_agnus", "Michael W. Smith"], ["text", "Stuart K. Hine"], ["melodie", "@schwedisch"], ["arr", "Joel Raney"]], kurz: ["Stuart K. Hine", "Michael W. Smith"], sprache: "englisch",
            info: {
              de: "Ein Gebet zum Lamm Gottes geht über in einen Hymnus des Staunens über die Größe Gottes und seiner Schöpfung.",
              en: "A prayer to the Lamb of God opens into a hymn of wonder at the greatness of God and of creation.",
              fr: "Prière à l’Agneau de Dieu, puis hymne d’émerveillement devant la grandeur de Dieu et de sa création." } },
          { titel: "Il est né", namen: [["autor", "Stéphane Sob (Sofoste)"]], sprache: "franzoesisch" },
          { titel: "Adeste fideles", namen: [["musik", "John F. Wade"]], sprache: "latein",
            info: {
              de: "Kommt, ihr Gläubigen, fröhlich und triumphierend, kommt nach Bethlehem: Seht den neugeborenen König der Engel. Kommt, lasst uns den Herrn anbeten.",
              en: "Come, all ye faithful, joyful and triumphant, come to Bethlehem and behold the newborn King of angels. Come, let us adore the Lord.",
              fr: "Venez, fidèles, joyeux et triomphants, venez à Bethléem : voyez le Roi des anges qui vient de naître. Venez, adorons le Seigneur." },
            text: "Adeste, fideles, laeti triumphantes,\nvenite, venite in Bethlehem.\nNatum videte Regem angelorum.\nVenite adoremus, venite adoremus,\nvenite adoremus Dominum.\n\nCantet nunc hymnos chorus angelorum,\ncantet nunc aula caelestium:\nGloria, gloria in excelsis Deo.\nVenite adoremus …\n\nErgo qui natus die hodierna,\nIesu, tibi sit gloria,\nPatris aeterni Verbum caro factum.\nVenite adoremus …" },
          { titel: "Tollite hostias", namen: [["musik", "Camille Saint-Saëns (1835–1921)"]], kurz: ["Camille Saint-Saëns"], sprache: "latein",
            info: {
              de: "Bringt eure Gaben und betet den Herrn an in seinem Heiligtum. Der Himmel freue sich, und die Erde jauchze vor dem Herrn, denn er kommt. Halleluja!",
              en: "Bring your offerings and worship the Lord in his holy courts. Let the heavens be glad and the earth rejoice before the Lord, for he is coming. Alleluia!",
              fr: "Apportez vos offrandes et adorez le Seigneur dans son saint parvis. Que les cieux se réjouissent et que la terre exulte devant le Seigneur, car il vient. Alléluia !" },
            text: "Tollite hostias,\net adorate Dominum\nin atrio sancto eius.\nLaetentur caeli,\net exsultet terra\na facie Domini,\nquoniam venit.\nAlleluia." },
          { titel: "Alleluia Joy to the world", namen: [["musik", "G. F. Haendel"], ["arr", "Armel Yopa"]], sprache: "englisch",
            info: {
              de: "Freue dich, Welt, der Herr ist gekommen: Die Erde empfange ihren König, jedes Herz bereite ihm einen Platz. Er regiert von Ewigkeit zu Ewigkeit.",
              en: "Joy to the world: let earth receive her King and every heart prepare him room. He shall reign for ever and ever.",
              fr: "Joie au monde, le Seigneur est venu : que la terre accueille son Roi, que chaque cœur lui prépare une place. Il règne pour les siècles des siècles." },
            text: "Joy to the world, the Lord is come!\nLet earth receive her King;\nLet every heart prepare Him room,\nAnd heaven and nature sing." },
          { titel: "La cantate de Noël", namen: [["musik", "Claude D’Aquin (1694–1772)"]], kurz: ["Claude D’Aquin"], sprache: "franzoesisch",
            zusatz: "soli" },
          { titel: "We wish you a merry Christmas", namen: [["melodie", "@westcountry"], ["arr", "Arthur Warrell"]], sprache: "englisch",
            info: {
              de: "Wir wünschen euch frohe Weihnachten und ein gutes neues Jahr! Gute Nachricht bringen wir euch und den Euren – und ohne Feigenpudding gehen wir nicht wieder fort.",
              en: "Good wishes for Christmas and the New Year, good tidings for you and your kin – and a firm refusal to leave without some figgy pudding.",
              fr: "Nous vous souhaitons un joyeux Noël et une bonne année ! Apportez-nous du pudding aux figues : nous l’aimons tant que nous ne partirons pas sans en avoir." },
            text: "We wish you a merry Christmas\nand a happy New Year.\n\nGood tidings we bring\nto you and your kin;\nwe wish you a merry Christmas\nand a happy New Year.\n\nNow bring us some figgy pudding …\nFor we all like figgy pudding …\nAnd we won’t go till we’ve got some …" }
        ]}
      ]
    },
    {
      id: "gospel", name: "gospel",
      gruppen: [
        { lieder: [
          { titel: "Eloyi", namen: [["arr", "Mbuso Ndlovu, Sydney Masetlhe"]], sprache: "xhosa", herkunft: "suedafrika",
            info: {
              de: "„Eloi, Eloi, lama sabachthani“ – mein Gott, mein Gott, warum hast du mich verlassen? Ein südafrikanisches Spiritual über den Ruf Jesu am Kreuz.",
              en: "“Eloi, Eloi, lama sabachthani” – my God, my God, why have you forsaken me? A South African spiritual on the cry of Jesus on the cross.",
              fr: "« Éloï, Éloï, lama sabachthani » : mon Dieu, mon Dieu, pourquoi m’as-tu abandonné ? Un spiritual sud-africain sur le cri de Jésus sur la croix." } },
          { titel: "Ndikhokhele Bawo", namen: [["melodie", "@traditionell"], ["arr", "Michael Barrett"]], sprache: "xhosa",
            info: {
              de: "Führe mich, Vater, durch die Mühen dieser Welt. Ich danke dir, denn du behütest mich und bleibst immer bei mir.",
              en: "Lead me, Father, through the troubles of this world. I thank you, for you still keep me and stay close to me always.",
              fr: "Guide-moi, Père, à travers les peines de ce monde. Je te rends grâce, car tu me gardes encore ; tu demeures toujours près de moi." } },
          { titel: "Ungowami",
            info: {
              de: "Du gehörst zu mir und ich gehöre zu dir, denn du bist meine Hoffnung. So sei es für immer.",
              en: "You are mine and I am yours, for you are my hope. May it be so for ever.",
              fr: "Tu es à moi et je suis à toi, car tu es mon espérance. Qu’il en soit ainsi pour toujours." } },
          { titel: "Baba yetu", namen: [["musik", "Christopher Tin"], ["text", "Chris Kiagiri"]], sprache: "swahili",
            info: {
              de: "Das Vaterunser, gesungen auf Swahili.",
              en: "The Lord’s Prayer, sung in Swahili.",
              fr: "Le Notre Père chanté en swahili." } },
          { titel: "Jambo",
            info: {
              de: "Ein Willkommenslied: Die Gäste werden begrüßt, und besungen wird ein schönes, friedliches Afrika.",
              en: "A song of welcome that greets the guests and celebrates a beautiful, peaceful Africa.",
              fr: "Chant de bienvenue : on salue les invités et on célèbre une Afrique belle et paisible." } },
          { titel: "Odobeni" },
          { titel: "Kumbaya", namen: [["fassung", "Soweto Gospel Choir"], ["transk", "Henri William Otsomotsi"]], kurz: ["Soweto Gospel Choir"],
            info: {
              de: "„Komm hierher, Herr“: Jemand weint, jemand betet – Herr, höre mein Gebet.",
              en: "“Come by here, Lord”: someone is crying, someone is praying – Lord, hear my prayer.",
              fr: "« Viens par ici, Seigneur » : quelqu’un pleure, quelqu’un prie ; Seigneur, écoute ma prière." } },
          { titel: "Everlasting", namen: [["interpret", "Brian Doerksen"]], sprache: "englisch",
            info: {
              de: "Von Ewigkeit zu Ewigkeit bist du Gott: Deine Treue bleibt durch alle Generationen.",
              en: "From everlasting to everlasting you are God: your faithfulness endures through the generations.",
              fr: "De toute éternité à toute éternité, tu es Dieu : ta fidélité demeure à travers les générations." } },
          { titel: "Come and See", sprache: "englisch",
            info: {
              de: "Kostet und seht, wie gut der Herr ist; sein Erbarmen ist jeden Morgen neu (Psalm 34; Klagelieder 3).",
              en: "Taste and see how good the Lord is; his mercies are new every morning (Psalm 34; Lamentations 3).",
              fr: "Goûtez et voyez comme le Seigneur est bon ; ses miséricordes se renouvellent chaque matin (Ps 34 ; Lm 3)." } },
          { titel: "Si tu veux le louer", sprache: "franzkreol",
            info: {
              de: "Wer Gott loben will, soll es von Herzen tun. In den kreolischen Strophen heißt „pa bizwen“: „nicht nötig“.",
              en: "If you want to praise him, do it from the heart. In the Creole verses, “pa bizwen” means “no need for”.",
              fr: "Si tu veux le louer, fais-le avec le cœur. Dans les couplets en créole, « pa bizwen » signifie « pas besoin de »." } },
          { titel: "Awesome God", sprache: "englisch",
            info: {
              de: "Ehrfurchtgebietender, mächtiger Gott, wir loben dich: Du bist hoch erhaben über alles.",
              en: "Awesome God, mighty God, we give you praise: you are lifted high above all things.",
              fr: "Dieu redoutable, Dieu puissant, nous te louons : tu es élevé au-dessus de tout." } }
        ]}
      ]
    }
  ],

  teil2: [
    {
      id: "folklore",
      gruppen: [
        { name: "Makossa", lieder: [
          { titel: "Gloria Jude Nnam",
            info: {
              de: "Kyrie und Gloria der Messe: „Herr, erbarme dich“, dann „Ehre sei Gott in der Höhe“.",
              en: "Kyrie and Gloria of the Mass: “Lord, have mercy”, then “Glory to God in the highest”.",
              fr: "Kyrie et Gloria de la messe : « Seigneur, prends pitié », puis « Gloire à Dieu au plus haut des cieux »." } },
          { titel: "Okonzi yamba", namen: [["melodie", "@folklore"], ["arr", "Djanio Ngongang Aubin Mauger"]], sprache: "lingala" },
          { titel: "O nkembo o likolo", namen: [["musik", "Abbé J. P. Makamba"], ["arr", "Edgar Vayemba"], ["transk", "Guinho Nzanza"]], sprache: "lingala",
            info: {
              de: "„Ehre sei Gott in der Höhe“ – ein Gloria auf Lingala.",
              en: "“Glory to God in the highest” – a Gloria in Lingala.",
              fr: "« Gloire au plus haut des cieux » : un Gloria en lingala." } },
          { titel: "Santu walongo", namen: [["arr", "Toussaint Chigolo"]],
            info: {
              de: "Sanctus: Heilig, heilig, heilig ist der Herr.",
              en: "Sanctus: Holy, holy, holy is the Lord.",
              fr: "Sanctus : Saint, saint, saint le Seigneur." } },
          { titel: "Mazu be wa a tat", namen: [["textmusik", "@unbekannt"], ["arr", "Eric Fogn’o"]], info: "gaben" },
          { titel: "Kolo limbisa ka ngai", namen: [["", "Ewey Nico"], ["", "Franck-Edgard (T-F-E)"]],
            info: {
              de: "„Herr, vergib mir“: Für die Sünden, die ich begangen habe, Herr, vergib mir.",
              en: "“Lord, forgive me”: for the sins I have committed, Lord, forgive me.",
              fr: "« Seigneur, pardonne-moi » : pour les péchés que j’ai commis, Seigneur, pardonne-moi." } },
          { titel: "Sangsu eke",
            info: {
              de: "Sanctus: Heilig ist der Herr, Gott aller Mächte und Gewalten.",
              en: "Sanctus: Holy is the Lord, God of hosts.",
              fr: "Sanctus : Saint est le Seigneur, Dieu de l’univers." } }
        ]},
        { name: "Grand Nord", lieder: [
          { titel: "Me tie baba (A ghi ki bo)", namen: [["musik", "Tubuo Evans"], ["transk", "Wilson Bruno Djeunang"]], sprache: "kom",
            info: {
              de: "Ein Danklied im Njang-Rhythmus.",
              en: "A song of thanksgiving in Njang rhythm.",
              fr: "Chant d’action de grâce sur un rythme njang." } },
          { titel: "Dume mi hokkete", namen: [["musik", "@unbekannt"], ["arr", "Emile Ronwe Manhouli"]], sprache: "fulfulde",
            info: {
              de: "Gesang zur Gabenbereitung: Was kann ich dir geben, mein Gott, für all das Gute, das du mir geschenkt hast?",
              en: "An offertory song: what shall I give you, my God, for all the good you have given me?",
              fr: "Chant d’offertoire : que te donnerai-je, mon Dieu, pour tout le bien que tu m’as donné ?" } },
          { titel: "Teddungal", namen: [["harm", "Nsame Roland"]], sprache: "fulfulde", herkunft: "nordkamerun",
            info: {
              de: "Gloria auf Fulfulde: Ehre sei Gott in der Höhe und Friede auf Erden.",
              en: "Gloria in Fulfulde: glory to God in the highest, and peace on earth.",
              fr: "Gloria en fulfulbé : gloire à Dieu au plus haut des cieux et paix sur la terre." } },
          { titel: "Manten Allah", namen: [["arr", "Jean Claude Bodié"]], sprache: "fulfulde", herkunft: "nordkamerun",
            info: {
              de: "„Lobt den Herrn“ mit Zimbeln und Zithern, tanzt vor Freude; lobt ihn mit Freude, Liebe und Vertrauen.",
              en: "“Praise the Lord” with cymbals and zithers, dance for joy; praise him with gladness, love and trust.",
              fr: "« Louez le Seigneur » avec les cymbales et les cithares ; dansez de joie ; louez-le avec joie, amour et confiance." } },
          { titel: "Chinaka", namen: [["musik", "Jude Nnam"]],
            info: {
              de: "„Sei ruhig: Gott kennt jede Lage.“",
              en: "“Relax, God is aware of every situation.”",
              fr: "« Sois tranquille : Dieu connaît chaque situation. »" } }
        ]},
        { name: "Bikutsi", lieder: [
          { titel: "Saint One fubane", namen: [["textmusik", "Rocky Rostand Loundou, Jean Paulin Nzoghe Ndoutoume"], ["arr", "Matt Gildas Ogoula Duchateaud"]], kurz: ["Rocky Rostand Loundou"], sprache: "fang", herkunft: "gabun",
            info: {
              de: "Sanctus auf Fang: Heilig, heilig, heilig ist der Herr.",
              en: "Sanctus in Fang: Holy, holy, holy is the Lord.",
              fr: "Sanctus en langue fang : Saint, saint, saint le Seigneur." } },
          { titel: "Duma layean e wa", namen: [["textmusik", "P. L. Betene"]], sprache: "ewondo", herkunft: "zentralkamerun",
            info: {
              de: "Gloria auf Ewondo: Ehre sei Gott in der Höhe.",
              en: "Gloria in Ewondo: glory to God in the highest.",
              fr: "Gloria en ewondo : gloire à Dieu au plus haut des cieux." } },
          { titel: "Assimba", namen: [["musik", "Pr. Gervais Mendo Ze"], ["transk", "Polycarpe Takom"]] }
        ]},
        { name: "Bensikin", lieder: [
          { titel: "Shupuh wo ma kweni", namen: [["textmusik", "Rodrigue Tiemeni"]], sprache: "feefee", herkunft: "westkamerun", info: "gaben" },
          { titel: "Alleluia Loga", namen: [["textmusik", "@unbekannt"], ["harm", "J. F. Mpola"]], sprache: "bassa", herkunft: "kamerun",
            info: {
              de: "Halleluja, lasst uns jubeln! Jesus bricht das Brot: „Das ist mein Leib.“ Die Ernte ist groß, doch es gibt nur wenige Arbeiter. Die Engel jubeln – antworten wir ihnen!",
              en: "Alleluia, let us shout for joy! Jesus breaks the bread: “This is my body.” The harvest is great, the labourers are few. The angels rejoice – let us answer them!",
              fr: "Alléluia, crions de joie ! Jésus rompt le pain : « Voici mon corps. » La moisson est grande, les ouvriers peu nombreux. Les anges exultent : répondons-leur !" } },
          { titel: "Fo ngon tsem", namen: [["textmusik", "Frédéric Bobda"]], sprache: "bafou", herkunft: "westkamerun", info: "gaben" },
          { titel: "Mpe pu mbu" },
          { titel: "Legue", namen: [["text", "@unbekannt"], ["harm", "Robert Joel Bouelet"]],
            info: {
              de: "„Nimm unsere Gaben an“ – ein Lied zur Gabenbereitung.",
              en: "“Receive our gifts” – an offertory song.",
              fr: "« Reçois nos dons » : chant d’offrande." } },
          { titel: "Nde na beyanga", namen: [["textmusik", "Nguille Sanama"], ["transk", "U. Nguille (Pipeau)"]] }
        ]}
      ]
    }
  ]
};
