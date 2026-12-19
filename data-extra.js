/* Politik-Atlas – Erweiterung: weitere Länder, Parteifamilien, Quellen, Politik-Kompass
   Datenstand Juni 2026. */
{
const P = (id, name, voll, fam, lr, rolle, gegr, vorsitz, kurz, pos) =>
  ({ id, name, voll, fam, lr, rolle, gegr, vorsitz, kurz,
     pos: { wi: pos[0], so: pos[1], mi: pos[2], kl: pos[3], au: pos[4] } });

window.LAENDER.push(
{
  id: "nl", iso: "528", name: "Niederlande", region: "Europa", typ: "parl",
  system: "Parlamentarische Monarchie",
  staat: "König Willem-Alexander",
  regierung: "Ministerpräsident Rob Jetten (D66, seit Februar 2026)",
  koalition: "Minderheitskoalition aus D66, VVD und CDA",
  parlament: "Zweite Kammer (150 Sitze) und Erste Kammer (75 Sitze, von den Provinzparlamenten gewählt)",
  wahlsystem: "Nahezu reine Verhältniswahl, das ganze Land ist ein Wahlkreis; ein Sitz entspricht rund 0,67 %",
  letzteWahl: "29. Oktober 2025 (vorgezogen)", naechsteWahl: "spätestens 2030",
  einwohner: "≈ 18 Mio.",
  intro: "Fast keine Sperrklausel: In der Zweiten Kammer sitzen regelmäßig 15 und mehr Parteien. Regierungsbildungen dauern oft Monate. 2025 gewann die liberale D66 knapp vor Geert Wilders’ PVV, deren Regierungsbeteiligung zuvor nach elf Monaten zerbrochen war.",
  sitze: [["SP",3,"#e0301e"],["PvdD",3,"#1e6b3a"],["GL-PvdA",20,"#c8102e"],["Denk",3,"#00b4b4"],["Volt",1,"#502379"],["D66",26,"#00ae41"],["50PLUS",2,"#92278f"],["CDA",18,"#007b5f"],["CU",3,"#00a7eb"],["VVD",22,"#0a2cca"],["BBB",4,"#95c11f"],["SGP",3,"#ea5b0c"],["JA21",9,"#9a9fd0"],["PVV",26,"#7fa7e6"],["FvD",7,"#841818"]],
  parteien: [
    P("d66","D66","Democraten 66","lib",4.5,"Regierung","1966","Rob Jetten",
      "Sozialliberale, proeuropäische Partei; stellt seit 2026 erstmals den Ministerpräsidenten.",
      ["Investitionen in Bildung und Innovation, Bau von bis zu zehn neuen Städten gegen die Wohnungsnot.","Gesellschaftsliberal: Sterbehilfe, Drogenpolitik, Bürgerrechte.","Geregelte Migration im Rahmen der EU, Aufnahme verteilt auf alle Gemeinden.","Ehrgeiziger Klimaschutz, Ausbau Wind auf See.","Vertiefung der EU, Unterstützung der Ukraine."]),
    P("pvv","PVV","Partij voor de Vrijheid","rechts",8.8,"Opposition","2006","Geert Wilders",
      "Rechtspopulistische Partei ohne Mitglieder außer Wilders selbst; 2023 stärkste Kraft, 2025 knapp Zweiter.",
      ["Senkung von Mieten und Energiesteuern, höhere Renten.","Gegen „Islamisierung“, strikt säkular gegenüber dem Islam.","Asylstopp, Grenzkontrollen, Ausweisung straffälliger Ausländer.","Gegen Klimaauflagen und Windparks.","EU-skeptisch („Nexit“ als Ziel im Programm)."]),
    P("vvd","VVD","Volkspartij voor Vrijheid en Democratie","lib",6.8,"Regierung","1948","Dilan Yeşilgöz-Zegerius",
      "Wirtschaftsliberale Partei, stellte 2010–2024 mit Mark Rutte den Premier.",
      ["Steuersenkungen, solide Staatsfinanzen.","Eigenverantwortung, Sicherheit.","Deutlich strengere Asylpolitik.","Kernkraft und Erneuerbare.","Atlantisch, höhere Verteidigungsausgaben."]),
    P("glpvda","GL-PvdA","GroenLinks–Partij van de Arbeid","sozd",2.8,"Opposition","2023 (Bündnis)","Jesse Klaver",
      "Bündnis aus Grünen und Sozialdemokraten, die sich zu einer Partei zusammenschließen.",
      ["Höhere Steuern auf Vermögen und Konzerngewinne, Mindestlohn erhöhen.","Sozialer Wohnungsbau, Gleichstellung.","Humanitäre Asylpolitik.","Schneller Ausstieg aus fossilen Energien.","Proeuropäisch."]),
    P("cda","CDA","Christen-Democratisch Appèl","kons",6.0,"Regierung","1980","Henri Bontenbal",
      "Christdemokratische Partei; 2025 deutliches Comeback.",
      ["Soziale Marktwirtschaft, Unterstützung für Familien.","Gemeinschaft, Ehrenamt, Familie.","Begrenzung der Migration bei Schutz von Flüchtlingen.","Klimaschutz mit Rücksicht auf Landwirtschaft, Kernkraft.","Proeuropäisch, starke NATO."]),
    P("ja21","JA21","JA21","rechts",8.0,"Opposition","2020","Joost Eerdmans",
      "Rechtskonservative Abspaltung vom Forum voor Democratie.",
      ["Niedrigere Steuern.","Konservativ.","Sehr restriktiv.","Gegen Klimaauflagen.","EU-kritisch, atlantisch."])
  ]
},
{
  id: "se", iso: "752", name: "Schweden", region: "Europa", typ: "parl",
  system: "Parlamentarische Monarchie",
  staat: "König Carl XVI. Gustaf",
  regierung: "Ministerpräsident Ulf Kristersson (Moderaterna, seit Oktober 2022)",
  koalition: "Minderheitsregierung aus Moderaterna, Christdemokraten und Liberalen, gestützt von den Schwedendemokraten („Tidö-Abkommen“)",
  parlament: "Reichstag (349 Sitze, Einkammersystem)",
  wahlsystem: "Verhältniswahl mit 4-%-Hürde",
  letzteWahl: "11. September 2022", naechsteWahl: "Reichstagswahl 13. September 2026 (Ergebnis nicht in diesem Datenstand)",
  einwohner: "≈ 10,6 Mio.",
  intro: "Schweden gilt als Musterland des Wohlfahrtsstaats. Die Politik ist in zwei Blöcke geteilt: Rot-Grün gegen das bürgerlich-rechte Lager. 2024 trat Schweden nach über 200 Jahren Bündnisfreiheit der NATO bei.",
  sitze: [["V",24,"#a3195b"],["S",107,"#d62f3a"],["MP",18,"#2e9a4e"],["C",24,"#009933"],["L",16,"#006ab3"],["M",68,"#52bdec"],["KD",19,"#005ea1"],["SD",73,"#dddd00"]],
  parteien: [
    P("s","S","Sveriges socialdemokratiska arbetareparti","sozd",3.5,"Opposition","1889","Magdalena Andersson",
      "Prägte den schwedischen Wohlfahrtsstaat und regierte die meiste Zeit seit den 1930er-Jahren.",
      ["Starker Wohlfahrtsstaat, weniger Gewinne für private Schul- und Pflegeträger.","Gleichheit, Kampf gegen Bandenkriminalität.","Strengere Migrationspolitik als früher, Fokus auf Integration.","Fossilfreie Wirtschaft, Ausbau der Stromnetze.","NATO-Mitgliedschaft befürwortet, Unterstützung der Ukraine."]),
    P("m","M","Moderata samlingspartiet","kons",6.8,"Regierung","1904","Ulf Kristersson",
      "Liberal-konservative Hauptpartei des bürgerlichen Lagers.",
      ["Steuersenkungen auf Arbeit, Haushaltsdisziplin.","Härtere Strafen gegen Bandenkriminalität.","Deutlich strengere Asyl- und Einbürgerungsregeln.","Neue Kernkraftwerke.","Treibende Kraft beim NATO-Beitritt."]),
    P("sd","SD","Sverigedemokraterna","rechts",8.5,"Stützt Regierung","1988","Jimmie Åkesson",
      "Nationalkonservative Partei mit Wurzeln im rechtsextremen Milieu; seit 2022 zweitstärkste Kraft.",
      ["Sozialstaat vorrangig für Staatsbürger.","Nationale Identität, Law and Order.","Minimale Asylzuwanderung, Rückkehrprämien.","Kernkraft statt Windkraft.","EU-skeptisch, inzwischen pro NATO."]),
    P("v","V","Vänsterpartiet","links",1.5,"Opposition","1917","Nooshi Dadgostar",
      "Sozialistische und feministische Partei.",
      ["Mehr Staat im Wohnungsbau, gegen Privatisierung.","Feminismus, Mieterrechte.","Humanitär.","Klimagerechtigkeit.","Kritisch gegenüber NATO."]),
    P("kd","KD","Kristdemokraterna","kons",7.0,"Regierung","1964","Ebba Busch",
      "Christdemokratische Partei; stellt die Energieministerin.",
      ["Entlastung von Familien.","Familie, Altenpflege.","Restriktiv.","Kernkraft.","Atlantisch."]),
    P("mp","MP","Miljöpartiet de gröna","gruen",2.5,"Opposition","1981","Amanda Lind, Daniel Helldén",
      "Grüne Partei.",
      ["Grüne Investitionen.","Bürgerrechte.","Humanitär.","Schneller Klimaschutz, gegen neue Kernkraft.","Proeuropäisch."]),
    P("l","L","Liberalerna","lib",5.8,"Regierung","1934","Simona Mohamsson",
      "Sozialliberale Partei, ringt um die Vier-Prozent-Hürde.",
      ["Marktwirtschaft.","Bildung, Bürgerrechte.","Integration durch Sprache und Arbeit.","Kernkraft.","Sehr proeuropäisch."])
  ]
},
{
  id: "hu", iso: "348", name: "Ungarn", region: "Europa", typ: "parl",
  system: "Parlamentarische Republik",
  staat: "Präsident Tamás Sulyok",
  regierung: "Ministerpräsident Péter Magyar (Tisza, seit Mai 2026)",
  koalition: "Tisza-Regierung nach dem Wahlsieg im April 2026",
  parlament: "Landesversammlung (199 Sitze, Einkammersystem)",
  wahlsystem: "Mischsystem: 106 Direktmandate, 93 Listenplätze; 5-%-Hürde",
  letzteWahl: "12. April 2026", naechsteWahl: "2030",
  einwohner: "≈ 9,6 Mio.",
  intro: "Unter Viktor Orbán (2010–2026) baute Fidesz das politische System mit Zweidrittelmehrheiten tiefgreifend um; Fachleute sprachen von einer „illiberalen Demokratie“, die EU fror Fördermittel wegen Rechtsstaatsmängeln ein. 2026 löste die neue Partei Tisza von Péter Magyar Fidesz ab. Die Machtübergabe ist noch frisch – Angaben bitte gegenprüfen.",
  parteien: [
    P("tisza","Tisza","Tisztelet és Szabadság Párt","kons",5.8,"Regierung","2020 / 2024","Péter Magyar",
      "Mitte-rechts-Partei des früheren Fidesz-Insiders Péter Magyar; Mitglied der EVP.",
      ["Korruptionsbekämpfung, Freigabe eingefrorener EU-Gelder, Investitionen in Gesundheit und Verkehr.","Wiederherstellung von Rechtsstaat und Pressefreiheit.","Fortsetzung des Grenzschutzes.","Pragmatisch.","Proeuropäisch und NATO-treu, Normalisierung des Verhältnisses zur Ukraine."]),
    P("fidesz","Fidesz","Fidesz – Ungarischer Bürgerbund (mit KDNP)","rechts",8.0,"Opposition","1988","Viktor Orbán",
      "Ursprünglich liberale Jugendpartei, unter Orbán nationalkonservativ; regierte 2010–2026. Gründungsmitglied der Fraktion Patrioten für Europa.",
      ["Staatlich gelenkte Wirtschaft, Sondersteuern für ausländische Konzerne, Preisdeckel.","„Christliche Demokratie“, Familienförderung, Einschränkung von LGBTQ-Rechten.","Grenzzaun, faktische Aussetzung des Asylrechts.","Russisches Gas und Kernkraft (Paks II).","EU-kritisch, gegen Waffenlieferungen an die Ukraine, gute Kontakte zu Moskau und Peking."]),
    P("mihazank","Mi Hazánk","Mi Hazánk Mozgalom","rechts",9.3,"Opposition","2018","László Toroczkai",
      "Rechtsextreme Partei, Abspaltung von Jobbik.",
      ["Protektionistisch.","Ultranationalistisch, gegen Impfpflichten.","Strikt dagegen.","Skeptisch.","EU-Austritt als Option."])
  ]
},
{
  id: "ng", iso: "566", name: "Nigeria", region: "Afrika", typ: "praes",
  system: "Präsidentielle Bundesrepublik",
  staat: "Präsident Bola Ahmed Tinubu (APC, seit Mai 2023) – zugleich Regierungschef",
  regierung: "Der Präsident leitet die Regierung; Vizepräsident Kashim Shettima",
  koalition: "APC-Mehrheit in beiden Kammern, verstärkt durch Übertritte aus der Opposition",
  parlament: "Nationalversammlung: Senat (109 Sitze) und Repräsentantenhaus (360 Sitze)",
  wahlsystem: "Präsident: Mehrheit plus mindestens 25 % in zwei Dritteln der Bundesstaaten; Parlament: Mehrheitswahl",
  letzteWahl: "25. Februar 2023", naechsteWahl: "Anfang 2027",
  einwohner: "≈ 230 Mio.",
  intro: "Bevölkerungsreichstes Land Afrikas, Föderation aus 36 Bundesstaaten. Seit 1999 demokratisch regiert. Parteien sind weniger ideologisch als in Europa; Herkunftsregion, Religion und Persönlichkeiten spielen eine große Rolle. Sicherheitsprobleme durch Boko Haram, ISWAP und bewaffnete Banden prägen die Politik.",
  parteien: [
    P("apc","APC","All Progressives Congress","kons",6.0,"Regierung","2013","Nentawe Yilwatda",
      "2013 aus mehreren Oppositionsparteien entstanden; stellt seit 2015 den Präsidenten.",
      ["Abschaffung der Treibstoffsubventionen und Freigabe des Naira-Kurses (2023), Steuerreform 2025.","Studienkredite, Sozialtransfers.","—","Gas als Übergangsenergie.","Regionale Führungsrolle in Westafrika."]),
    P("pdp","PDP","Peoples Democratic Party","kons",5.5,"Opposition","1998","—",
      "Regierte 1999–2015; durch Übertritte vieler Gouverneure zur APC stark geschwächt.",
      ["Marktwirtschaftlich.","Pragmatisch.","—","—","Pragmatisch."]),
    P("adc","ADC","African Democratic Congress","sonst",5.0,"Opposition","2005 / 2025","David Mark",
      "Seit 2025 Plattform einer Oppositionskoalition um Atiku Abubakar und Peter Obi für die Wahl 2027.",
      ["Kritik an den Folgen der Subventionsstreichung.","Kampf gegen Korruption.","—","—","—"]),
    P("lp","LP","Labour Party","sozd",3.5,"Opposition","2002","—",
      "Gewerkschaftsnahe Partei; mit Peter Obi 2023 drittstärkste Kraft bei der Präsidentschaftswahl, seither durch Führungsstreit geschwächt.",
      ["Produktion statt Konsum, Arbeitnehmerrechte.","Junge, städtische Wählerschaft.","—","—","—"])
  ]
},
{
  id: "il", iso: "376", name: "Israel", region: "Asien", typ: "parl",
  system: "Parlamentarische Republik",
  staat: "Präsident Isaac Herzog",
  regierung: "Ministerpräsident Benjamin Netanjahu (Likud, seit Dezember 2022; insgesamt am längsten amtierender Regierungschef)",
  koalition: "Rechts-religiöse Koalition; ultraorthodoxe Parteien verließen 2025 im Streit um die Wehrpflicht die Regierung",
  parlament: "Knesset (120 Sitze, Einkammersystem)",
  wahlsystem: "Reine Verhältniswahl, ein landesweiter Wahlkreis, 3,25-%-Hürde",
  letzteWahl: "1. November 2022", naechsteWahl: "Knessetwahl spätestens Oktober 2026 (Ergebnis nicht in diesem Datenstand)",
  einwohner: "≈ 10 Mio.",
  intro: "Israel hat keine geschriebene Verfassung, sondern Grundgesetze. Die Justizreform der Regierung löste 2023 Massenproteste aus. Nach dem Hamas-Angriff vom 7. Oktober 2023 folgte der Krieg in Gaza; seit Oktober 2025 gilt eine Waffenruhe. Netanjahu steht zudem in einem Korruptionsprozess vor Gericht.",
  sitze: [["Hadash-Ta’al",5,"#7a1f1f"],["Ra’am",5,"#2e7d32"],["Arbeitspartei",4,"#d62f3a"],["Jesch Atid",24,"#1d4f9e"],["Nationale Einheit",12,"#3a8fd8"],["Jisrael Beitenu",6,"#5ab0e0"],["Likud",32,"#1d5fae"],["Schas",11,"#222222"],["VTJ",7,"#555555"],["Religiöser Zionismus",14,"#7b5132"]],
  parteien: [
    P("likud","Likud","Likud – Nationalliberale Bewegung","rechts",7.8,"Regierung","1973","Benjamin Netanjahu",
      "Nationalkonservative Partei, dominiert die israelische Rechte.",
      ["Marktwirtschaft, Steuersenkungen, Hightech-Förderung.","Justizreform zur Stärkung der Regierung gegenüber dem Obersten Gericht.","Einwanderung nach dem Rückkehrgesetz für Juden; restriktiv gegenüber afrikanischen Asylsuchenden.","Gasförderung im Mittelmeer.","Militärische Stärke, Ablehnung eines palästinensischen Staates in der jetzigen Form, enge Allianz mit den USA."]),
    P("yeshatid","Jesch Atid","Jesch Atid („Es gibt eine Zukunft“)","lib",4.5,"Opposition","2012","Jair Lapid",
      "Säkular-zentristische Partei, größte Oppositionsfraktion.",
      ["Mittelstand, Lebenshaltungskosten.","Wehrpflicht auch für Ultraorthodoxe, Zivilehe.","Pragmatisch.","Erneuerbare.","Westlich orientiert, offen für Trennung von den Palästinensern."]),
    P("nationaleeinheit","Nationale Einheit","HaMachane HaMamlachti","kons",5.5,"Opposition","2022","Benny Gantz",
      "Mitte-Partei des früheren Generalstabschefs; war 2023–2024 im Kriegskabinett.",
      ["—","Staatliche Untersuchung zum 7. Oktober.","—","—","Sicherheit, Normalisierung mit arabischen Staaten."]),
    P("rz","Religiöser Zionismus","HaTzionut HaDatit","rechts",9.5,"Regierung","1998 / 2022","Bezalel Smotrich",
      "Religiös-nationalistische Partei der Siedlerbewegung; stellt den Finanzminister. Bündnispartner Otzma Jehudit (Itamar Ben-Gvir) ist noch weiter rechts.",
      ["—","Jüdisch-religiöse Prägung des Staates.","—","—","Ausbau der Siedlungen, Annexion des Westjordanlands."]),
    P("schas","Schas","Schas","sonst",7.0,"Koalition, nicht im Kabinett","1984","Arje Deri",
      "Ultraorthodoxe Partei sephardischer Juden.",
      ["Sozialleistungen für kinderreiche Familien.","Religiöses Recht in Personenstandsfragen, Befreiung vom Wehrdienst für Tora-Studenten.","—","—","Unterstützt die Regierungslinie."]),
    P("demokraten","Die Demokraten","HaDemokratim","sozd",2.5,"Opposition","2024","Jair Golan",
      "Zusammenschluss von Arbeitspartei und Meretz.",
      ["Sozialstaat.","Liberale Demokratie, gegen die Justizreform.","Humanitär.","Klimaschutz.","Zweistaatenlösung."])
  ]
},
{
  id: "ir", iso: "364", name: "Iran", region: "Asien", typ: "auto",
  system: "Islamische Republik (Theokratie mit gewählten Institutionen)",
  staat: "Revolutionsführer als oberste Instanz, auf Lebenszeit vom Expertenrat bestimmt – nach den Kriegshandlungen 2025/26 aktuellen Stand prüfen",
  regierung: "Präsident Massud Peseschkian (seit Juli 2024)",
  koalition: "Keine Parteienregierung; Machtkampf zwischen Hardlinern und gemäßigten Kräften",
  parlament: "Islamische Beratende Versammlung (Madschlis, 290 Sitze)",
  wahlsystem: "Direktwahlen, aber der Wächterrat lässt Kandidaten zu oder schließt sie aus",
  letzteWahl: "Präsident: Juli 2024; Parlament: März 2024", naechsteWahl: "Parlament 2028",
  einwohner: "≈ 91 Mio.",
  intro: "Seit der Revolution 1979 verbindet der Iran republikanische Institutionen mit religiöser Herrschaft. Der Revolutionsführer kontrolliert Armee, Revolutionsgarden, Justiz und Staatsmedien; der zwölfköpfige Wächterrat siebt Kandidaten aus. Im Juni 2025 griffen Israel und die USA iranische Atom- und Militäranlagen an. Die Lage ist sehr dynamisch.",
  parteien: [
    P("prinzipalisten","Prinzipalisten","Konservatives Lager (Osulgarajan)","staat",7.5,"Dominierendes Lager","1979 ff.","—",
      "Lose Allianz von Hardlinern, die dem Revolutionsführer nahestehen; kontrolliert Parlament und Justiz. Iran hat keine Parteien im westlichen Sinn, sondern Lager und Listen.",
      ["„Widerstandsökonomie“ gegen Sanktionen, große Rolle der Revolutionsgarden und Stiftungen.","Strenge Durchsetzung islamischer Regeln, etwa der Kopftuchpflicht.","—","Öl und Gas.","Gegnerschaft zu USA und Israel, „Achse des Widerstands“, Nähe zu Russland und China."]),
    P("reformer","Reformer","Reformlager (Eslahtalaban)","sonst",4.5,"Stellt den Präsidenten","1997 ff.","—",
      "Strebt Reformen innerhalb des Systems an; viele Kandidaten werden vom Wächterrat ausgeschlossen.",
      ["Öffnung der Wirtschaft, Aufhebung der Sanktionen durch Verhandlungen.","Mehr gesellschaftliche Freiheiten, weniger Internetzensur.","—","—","Diplomatie und Atomverhandlungen mit dem Westen."])
  ]
}
);

/* Parteifamilien: Hintergrund */
window.FAMTEXT = {
  kons: { text: "Konservative Parteien wollen Bewährtes bewahren und Veränderung behutsam gestalten. Christdemokratische Parteien entstanden vor allem nach 1945 in Kontinentaleuropa und verbinden christliche Soziallehre mit sozialer Marktwirtschaft.",
    wurzeln: "Edmund Burkes Kritik an der Französischen Revolution (1790); katholische Soziallehre; Wiederaufbau nach 1945.",
    netz: "Internationale Demokratische Union (IDU), Christlich Demokratische Internationale; im EU-Parlament die EVP.",
    pos: ["Marktwirtschaft mit solider Haushaltsführung", "Familie, Tradition und innere Sicherheit", "Begrenzung irregulärer Zuwanderung", "Klimaschutz, aber technologieoffen", "Bündnistreue und starke Verteidigung"] },
  sozd: { text: "Sozialdemokratische Parteien wollen soziale Gerechtigkeit innerhalb der Marktwirtschaft erreichen – durch Sozialstaat, Arbeitnehmerrechte und Umverteilung. Viele waren lange die prägenden Volksparteien Europas.",
    wurzeln: "Arbeiterbewegung des 19. Jahrhunderts; Abkehr vom Marxismus (Godesberger Programm 1959); „Dritter Weg“ der 1990er.",
    netz: "Sozialistische Internationale, Progressive Allianz; im EU-Parlament die S&D.",
    pos: ["Öffentliche Investitionen, höhere Besteuerung hoher Einkommen", "Starker Sozialstaat, Mindestlohn, Tarifbindung", "Gesteuerte Zuwanderung mit Integration", "Klimaschutz mit sozialem Ausgleich", "Multilateralismus, Diplomatie und Bündnistreue"] },
  lib: { text: "Liberale Parteien stellen die Freiheit des Einzelnen in den Mittelpunkt. Wirtschaftsliberale betonen Markt und niedrige Steuern, Sozialliberale stärker Bürgerrechte. Zentristische Parteien verorten sich bewusst zwischen den Lagern.",
    wurzeln: "Aufklärung; John Locke, Adam Smith, John Stuart Mill; bürgerliche Revolutionen des 18. und 19. Jahrhunderts.",
    netz: "Liberale Internationale; im EU-Parlament Renew Europe.",
    pos: ["Freier Markt, Entbürokratisierung, Freihandel", "Bürgerrechte und gesellschaftliche Liberalität", "Arbeitsmigration nach Bedarf", "Klimaschutz über Marktinstrumente wie den Emissionshandel", "Internationale Zusammenarbeit, oft proeuropäisch"] },
  gruen: { text: "Grüne Parteien stellen Ökologie und Klimaschutz ins Zentrum und verbinden das meist mit gesellschaftlich progressiven Positionen, Basisdemokratie und Menschenrechten.",
    wurzeln: "Umwelt-, Anti-Atom-, Friedens- und Frauenbewegung der 1970er- und 1980er-Jahre.",
    netz: "Global Greens (seit 2001); im EU-Parlament die Fraktion Grüne/EFA.",
    pos: ["Ökologischer Umbau der Wirtschaft", "Gleichstellung, Vielfalt, Bürgerrechte", "Humanitäre Flüchtlingspolitik", "Schneller Ausstieg aus fossilen Energien", "Wertegeleitete Außenpolitik, Menschenrechte"] },
  links: { text: "Links der Sozialdemokratie stehen sozialistische und linkspopulistische Parteien. Sie fordern stärkere Umverteilung, mehr öffentliches Eigentum und sind oft kritisch gegenüber Militärbündnissen.",
    wurzeln: "Marxismus und Arbeiterbewegung; Neue Linke ab 1968; Linkspopulismus nach der Finanzkrise 2008.",
    netz: "Partei der Europäischen Linken; im EU-Parlament die Fraktion Die Linke (GUE/NGL).",
    pos: ["Vermögensteuer, Vergesellschaftung, Preisregulierung", "Ausbau öffentlicher Daseinsvorsorge", "Offene, humanitäre Migrationspolitik", "Klimagerechtigkeit", "Gegen Aufrüstung, kritisch gegenüber der NATO"] },
  rechts: { text: "Nationalkonservative und rechtspopulistische Parteien betonen nationale Souveränität und Identität und wollen Zuwanderung stark begrenzen. Die Familie ist vielfältig – von etablierten Regierungsparteien bis zu Parteien, die Sicherheitsbehörden als extremistisch einstufen. Die Zuordnung einzelner Parteien ist in der Forschung teils umstritten.",
    wurzeln: "Nationalismus des 19. Jahrhunderts; neue Rechtsparteien seit den 1980er-Jahren; Aufschwung nach Finanz- und Migrationskrise.",
    netz: "Kein weltweiter Dachverband; Netzwerke wie die CPAC-Konferenzen; im EU-Parlament EKR, Patrioten für Europa und ESN.",
    pos: ["Wirtschaftlich uneinheitlich, oft protektionistisch", "Nationale Identität, traditionelle Werte, Law and Order", "Starke Begrenzung der Zuwanderung", "Skepsis gegenüber Klimapolitik", "Souveränität vor supranationaler Zusammenarbeit"] },
  staat: { text: "In Einparteien- und autoritären Systemen sind Parteien keine Konkurrenten im Wettbewerb um Wählerstimmen, sondern Instrumente der Herrschaft. Die Links-Rechts-Einordnung ist hier nur bedingt aussagekräftig.",
    wurzeln: "Leninistisches Parteimodell; Machtparteien in Autokratien.",
    netz: "—",
    pos: ["Staatlich gelenkt", "Kontrolle von Gesellschaft und Medien", "Staatlich gesteuert", "Je nach Land sehr unterschiedlich", "Machterhalt und Großmachtinteressen"] },
  sonst: { text: "Regionalparteien vertreten die Interessen einzelner Landesteile, oft bis hin zur Unabhängigkeit. Dazu kommen religiöse Parteien, Protestbewegungen und auf einzelne Personen zugeschnittene Parteien.",
    wurzeln: "Regionale Identitäten, religiöse Milieus, Protest gegen etablierte Parteien.",
    netz: "Regionalparteien teils in der Europäischen Freien Allianz.",
    pos: ["Unterschiedlich", "Unterschiedlich", "Unterschiedlich", "Unterschiedlich", "Häufig mehr Autonomie für die eigene Region"] }
};

/* Offizielle Websites (nur, wo die Adresse gesichert ist) */
window.WEB = {
  "de:cdu":"https://www.cdu.de","de:afd":"https://www.afd.de","de:spd":"https://www.spd.de","de:gruene":"https://www.gruene.de","de:linke":"https://www.die-linke.de","de:fdp":"https://www.fdp.de","de:bsw":"https://bsw-vg.de",
  "fr:ren":"https://parti-renaissance.fr","fr:rn":"https://rassemblementnational.fr","fr:lfi":"https://lafranceinsoumise.fr","fr:ps":"https://www.parti-socialiste.fr","fr:lr":"https://republicains.fr",
  "gb:lab":"https://labour.org.uk","gb:con":"https://www.conservatives.com","gb:reform":"https://www.reformparty.uk","gb:ld":"https://www.libdems.org.uk","gb:ukgreen":"https://greenparty.org.uk","gb:snp":"https://www.snp.org",
  "it:fdi":"https://www.fratelli-italia.it","it:pd":"https://www.partitodemocratico.it","it:m5s":"https://www.movimento5stelle.eu","it:fi":"https://www.forzaitalia.it",
  "es:psoe":"https://www.psoe.es","es:pp":"https://www.pp.es","es:vox":"https://www.voxespana.es","es:junts":"https://junts.cat",
  "pl:pis":"https://pis.org.pl","pl:konf":"https://konfederacja.pl","pl:psl":"https://psl.pl",
  "eu:evp":"https://www.eppgroup.eu","eu:sd":"https://www.socialistsanddemocrats.eu","eu:ekr":"https://ecrgroup.eu","eu:renew":"https://www.reneweuropegroup.eu","eu:gefa":"https://www.greens-efa.eu","eu:left":"https://left.eu",
  "us:gop":"https://gop.com","us:dem":"https://democrats.org",
  "ca:lpc":"https://liberal.ca","ca:cpc":"https://www.conservative.ca","ca:ndp":"https://www.ndp.ca","ca:bq":"https://www.blocquebecois.org",
  "mx:pan":"https://www.pan.org.mx","mx:pri":"https://pri.org.mx",
  "br:pt":"https://pt.org.br","br:mdb":"https://www.mdb.org.br",
  "in:bjp":"https://www.bjp.org","in:inc":"https://www.inc.in","in:aitc":"https://aitcofficial.org",
  "jp:ldp":"https://www.jimin.jp","jp:cdp":"https://cdp-japan.jp","jp:ishin":"https://o-ishin.jp","jp:dpfp":"https://new-kokumin.jp","jp:sanseito":"https://www.sanseito.jp",
  "kr:dpk":"https://theminjoo.kr","kr:ppp":"https://www.peoplepowerparty.kr",
  "ru:er":"https://er.ru","ru:kprf":"https://kprf.ru","ru:ldpr":"https://ldpr.ru",
  "tr:akp":"https://www.akparti.org.tr","tr:chp":"https://chp.org.tr","tr:mhp":"https://www.mhp.org.tr",
  "za:anc":"https://www.anc1912.org.za","za:da":"https://www.da.org.za",
  "au:alp":"https://www.alp.org.au","au:lib-au":"https://www.liberal.org.au","au:grn-au":"https://greens.org.au","au:on":"https://www.onenation.org.au",
  "nl:d66":"https://d66.nl","nl:pvv":"https://www.pvv.nl","nl:vvd":"https://www.vvd.nl","nl:cda":"https://www.cda.nl","nl:ja21":"https://ja21.nl",
  "se:s":"https://www.socialdemokraterna.se","se:m":"https://moderaterna.se","se:sd":"https://sd.se","se:v":"https://www.vansterpartiet.se","se:kd":"https://kristdemokraterna.se","se:mp":"https://www.mp.se","se:l":"https://www.liberalerna.se",
  "hu:fidesz":"https://fidesz.hu","hu:mihazank":"https://mihazank.hu"
};

/* Politik-Kompass: e = Wirtschaftsachse (+ = marktorientiert), g = Gesellschaftsachse (+ = traditionell/autoritär) */
window.KOMPASS = [
  ["Sehr hohe Vermögen sollten stärker besteuert werden.", "e", -1],
  ["Der gesetzliche Mindestlohn sollte deutlich steigen.", "e", -1],
  ["Der Staat sollte auch in Krisen möglichst keine neuen Schulden machen.", "e", 1],
  ["Energieversorgung und Bahn gehören in öffentliche Hand.", "e", -1],
  ["Unternehmen sollten deutlich weniger reguliert werden.", "e", 1],
  ["Wer Sozialleistungen erhält, sollte stärker zu Gegenleistungen verpflichtet werden.", "e", 1],
  ["Niedrigere Steuern sind wichtiger als mehr staatliche Leistungen.", "e", 1],
  ["Die Zuwanderung sollte deutlich begrenzt werden.", "g", 1],
  ["Gleichgeschlechtliche Paare sollten in allen Rechten gleichgestellt sein.", "g", -1],
  ["Klimaschutz sollte Vorrang haben, auch wenn Energie dadurch teurer wird.", "g", -1],
  ["Mehr Befugnisse für die Polizei und härtere Strafen machen das Land sicherer.", "g", 1],
  ["Nationale Entscheidungen sollten Vorrang vor internationalen Abkommen haben.", "g", 1],
  ["Der Staat sollte traditionelle Familienmodelle besonders fördern.", "g", 1],
  ["Schwangerschaftsabbrüche sollten legal und gut zugänglich sein.", "g", -1],
  ["Geflüchtete sollten schnell arbeiten dürfen und gezielt integriert werden.", "g", -1]
];
/* typische Lage der Parteifamilien auf beiden Achsen (−1 bis 1), stark vereinfacht */
window.FAMPOS = { links: [-0.8, -0.5], sozd: [-0.45, -0.25], gruen: [-0.4, -0.75], lib: [0.5, -0.45], kons: [0.45, 0.4], rechts: [0.25, 0.85] };

window.QUIZ.push(
  ["Welches Land kommt fast ohne Sperrklausel aus, sodass ein Sitz rund 0,67 % der Stimmen entspricht?", ["Schweden","Niederlande","Ungarn","Israel"], 1, "In der niederländischen Zweiten Kammer sitzen daher regelmäßig 15 und mehr Parteien."],
  ["Welches Gremium entscheidet im Iran, wer bei Wahlen kandidieren darf?", ["Expertenrat","Madschlis","Wächterrat","Revolutionsgarden"], 2, "Der Wächterrat aus zwölf Juristen und Geistlichen prüft alle Kandidaten."],
  ["Wie viele Sitze hat die israelische Knesset?", ["100","120","150","180"], 1, "Gewählt wird in einem einzigen landesweiten Wahlkreis mit 3,25-%-Hürde."]
);
}
