// Englische Version: Seite mit ?en öffnen. Neue deutsche Texte hier mit Übersetzung ergänzen.
(function () {
  var en = /[?&]en(?:[=&]|$)/.test(location.search);
  document.querySelectorAll(".lang a").forEach(function (a) {
    if ((a.lang === "en") === en) a.setAttribute("aria-current", "true");
  });
  if (!en) return;

  var t = {
    "Projekte": "Projects",
    "Kontakt": "Contact",
    "Offen für Werkstudentenstellen": "Open to working student roles",
    "Hi, ich bin": "Hi, I'm",
    "Ich mache": "I do",
    "Web-Entwicklung": "web development",
    "Medieninformatik-Student an der Hochschule Düsseldorf im 7. Semester. Ich entwickle im Team Web-Apps und mobile Anwendungen, strukturiere Datenbanken mit SQL und beschäftige mich mit IT-Security. Aus dem Studium bringe ich Java, Python, JavaScript und PHP mit, dazu Teamarbeit mit Git und Projektplanung. KI-Tools nutze ich täglich beim Programmieren, und im Praktikum habe ich Einblicke in den IT-Support bekommen.": "Media informatics student in my 7th semester at Hochschule Düsseldorf (HSD), a university of applied sciences. I build web and mobile apps in teams, structure databases with SQL and study IT security. My degree has given me Java, Python, JavaScript and PHP, along with teamwork using Git and project planning. I use AI tools every day when I code, and an internship gave me a first look at IT support.",
    "Projekte ansehen →": "View projects →",
    "Kontakt aufnehmen": "Get in touch",
    "Werkstudent: ab sofort": "Working student: available now",
    "Praktikum: ab März 2027": "Internship: from March 2027",
    "// Steckbrief": "// Profile",
    "studium:": "degree:",
    "\"Medieninformatik\"": "\"Media Informatics\"",
    "hochschule:": "university:",
    "daten: [": "data: [",
    "\"IT-Sicherheit\"": "\"IT Security\"",
    "\"KI-Tools\"": "\"AI tools\"",
    "sucht:": "lookingFor:",
    "\"Werkstudentenstelle\"": "\"Student job\"",
    "abSofort:": "availableNow:",
    "Keine Fehler": "No errors",
    "// werdegang": "// journey",
    "Highlights aus meinem Studium": "Highlights from my studies",
    "Eine Auswahl meiner Projekte. Dazu kommen alle Module aus 7 Semestern Medieninformatik. Klick auf ein Projekt, um es dir anzusehen.": "A selection of my projects, alongside the modules from 7 semesters of media informatics. Click a project to take a look.",
    "WiSe 23/24": "Winter 23/24",
    "Studienstart": "Started my degree",
    "Medieninformatik an der HSD": "Media Informatics at HSD",
    "WiSe 24/25": "Winter 24/25",
    "SoSe 26": "Summer 26",
    "WiSe 26/27": "Winter 26/27",
    "MyHSD-App": "MyHSD app",
    "Mobile App · Team": "Mobile app · Team",
    "Tag der offenen Tür": "Open Day",
    "aktuell": "current",
    "// projekte": "// projects",
    "Woran ich gearbeitet habe": "What I've worked on",
    "Vier Projekte aus meinem Studium, von Web-Apps über eine Mobile App und ein Spiel bis zum Imagefilm.": "Four projects from my studies: a web app, a mobile app, a game and a promotional film.",
    "WiSe 2026/27 · Team": "Winter 2026/27 · Team",
    "Web-Display für Studierende der HSD mit allen Campus-Infos an einem Ort.": "A web display that gives HSD students all campus information in one place.",
    "Interaktive Raumpläne für mehrere Gebäude umgesetzt": "Built interactive floor plans for several buildings",
    "Filter nach Raumarten, Zoom und Live-Belegung": "Room type filters, zoom and live occupancy",
    "Veranstaltungsliste und „Du bist hier“-Markierung": "Event list and “You are here” marker",
    "Ergebnisse im Team präsentiert": "Presented the results as a team",
    "SoSe 2026 · Team": "Summer 2026 · Team",
    "Campus-App von Studierenden für Studierende der HSD, als Projekt im Team weiterentwickelt.": "A campus app by students for students at HSD, developed further as a team project.",
    "Öffnungszeiten der Gebäude ins Dashboard eingebaut": "Added building opening hours to the dashboard",
    "Campusplan um einen Gebäudeplan mit Raum-Icons ergänzt": "Extended the campus map with a building plan and room icons",
    "Automatische Tests repariert, Abhängigkeiten aktualisiert": "Fixed automated tests and updated dependencies",
    "Im App Store ansehen ↗": "View on the App Store ↗",
    "SoSe 2026": "Summer 2026",
    "Ein Film über den Tag der offenen Tür an der HSD, von der Kamera bis zur Veröffentlichung.": "A film about the HSD open day, from shooting to publication.",
    "Videodreh und Interviews mit Besucherinnen und Besuchern": "Filming and interviews with visitors",
    "Rohschnitt und finaler Schnitt in DaVinci Resolve": "Rough cut and final cut in DaVinci Resolve",
    "Veröffentlicht auf der Website der Hochschule": "Published on the university website",
    "Kamera": "Camera",
    "Videoschnitt": "Video editing",
    "WiSe 2024/25 · Team": "Winter 2024/25 · Team",
    "Ein 2D-Snake-Spiel im Browser mit mehreren Leveln, Tränken und Gegnern, im sechsköpfigen Team entwickelt. Ich habe an Spielideen, Grafik und Code mitgearbeitet.": "A 2D snake game for the browser with several levels, potions and enemies, developed in a team of six. I contributed to the game ideas, artwork and code.",
    "Spielideen und Konzept mitentwickelt": "Helped develop the game ideas and concept",
    "Pixel-Art gezeichnet, z. B. Früchte, Pilz und Schneeball": "Drew pixel art, such as the fruit, mushroom and snowball",
    "Regeneffekt für das Tempel-Level programmiert": "Programmed the rain effect for the temple level",
    "Animationen ergänzt und überarbeitet": "Added and reworked animations",
    "Spiellogik im Team mit durchdacht, Aufbau nach MVC": "Worked through the game logic with the team, MVC structure",
    "▶ Jetzt spielen": "▶ Play now",
    "Pixel-Art": "Pixel art",
    "Mein Werkzeugkasten": "My toolbox",
    "Softwareentwicklung": "Software development",
    "Datenbanken & IT-Security": "Databases & IT security",
    "Datenbanksysteme": "Database systems",
    "Datenmodellierung": "Data modelling",
    "IT-Sicherheit": "IT security",
    "Security Engineering (aktuell)": "Security engineering (current)",
    "REST-APIs": "REST APIs",
    "Tools & Arbeitsweise": "Tools & ways of working",
    "Teamarbeit": "Teamwork",
    "Projektplanung": "Project planning",
    "KI-Tools (Claude)": "AI tools (Claude)",
    "// kontakt": "// contact",
    "Lass uns": "Let's",
    "zusammenarbeiten.": "work together.",
    "Ich suche eine Werkstudentenstelle oder ein Praktikum in Düsseldorf und Umgebung, am liebsten in der Web- oder App-Entwicklung.": "I'm looking for a working student role or an internship in and around Düsseldorf, ideally in web or app development.",
    "E-Mail": "Email",
    "Kopieren": "Copy",
    "Kopiert ✓": "Copied ✓",
    "Markiert": "Selected",
    "Ort": "Location",
    "Impressum": "Legal notice (German)",
    "Hauptnavigation": "Main navigation",
    "Foto von Eren Cetinbas": "Photo of Eren Cetinbas",
    "Sprache": "Language",
    "Steckbrief als Code": "Profile written as code",
    "Ich mache Web-Entwicklung, App-Entwicklung, KI-gestützte Entwicklung, Datenbanken mit SQL, IT-Security, UI-Design, Teamarbeit mit Git und Projektplanung": "I do web development, app development, AI-assisted coding, SQL databases, IT security, UI design, teamwork with Git and project planning",
    "CampusNow: Raumpläne-Seite mit Campusplan der HSD, farbigen Gebäuden und Legende": "CampusNow: floor plan page with the HSD campus map, coloured buildings and a legend",
    "Startseite der MyHSD-App auf dem Handy mit Kacheln für myHSD Dash, Mensa, Prüfungen und Campusplan": "MyHSD app home screen on a phone with tiles for myHSD Dash, canteen, exams and campus map",
    "Schnitt des Films zum Tag der offenen Tür in DaVinci Resolve mit Intro, Interview-Clips und Audiospuren": "Editing the open day film in DaVinci Resolve with intro, interview clips and audio tracks",
    "Super Snake: Logo mit Kobra sowie die Pixel-Sprites Apfel und Bug": "Super Snake: cobra logo with the apple and bug pixel sprites"
  };
  window.T = function (s) { return t[s] || s; };
  window.WORTE = ["web development", "app development", "AI-assisted coding", "SQL databases", "IT security", "UI design", "teamwork with Git", "project planning"];

  document.documentElement.lang = "en";
  var d = document.querySelector('meta[name="description"]');
  if (d) d.content = "Portfolio of Eren Cetinbas, media informatics student at Hochschule Düsseldorf: web, app and video projects.";
  var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), n;
  while ((n = w.nextNode())) {
    var k = n.nodeValue.trim();
    if (t[k] && n.parentNode.nodeName !== "SCRIPT") n.nodeValue = n.nodeValue.replace(k, function () { return t[k]; });
  }
  document.querySelectorAll("[alt],[aria-label]").forEach(function (e) {
    ["alt", "aria-label"].forEach(function (a) {
      var v = e.getAttribute(a);
      if (t[v]) e.setAttribute(a, t[v]);
    });
  });
})();
