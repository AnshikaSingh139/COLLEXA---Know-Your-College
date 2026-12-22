COLLEXA media guide
=================
Use only photos you are licensed to use (Pexels, Unsplash, Wikimedia Commons, or images you generate/own). Do not use copyrighted college photos without permission.
AI-generated campus images are fine as conceptual visuals. Note the licence/credit in src/data/media.ts (GalleryItem.credit) where required.
Missing files show a locally generated illustrated campus scene (never a broken image), so the site always looks complete. A real photo with the exact file name below automatically replaces the illustration. Recommended: landscape JPG, ~1600x1000, under 400 KB.

Landing page / dashboard hero (this folder): hero-campus.jpg hero-students.jpg hero-library.jpg about-campus.jpg auth-campus.jpg cta-graduation.jpg campus-aerial.jpg student-life.jpg graduation.jpg tour-main/library/hostel/lab/fest.jpg

Per-college files (one folder per college, each image must be unique to that college):
  colleges/northbridge-institute-of-technology/cover.jpg
  colleges/northbridge-institute-of-technology/campus.jpg
  colleges/northbridge-institute-of-technology/academic-buildings.jpg
  colleges/northbridge-institute-of-technology/classrooms.jpg
  colleges/northbridge-institute-of-technology/laboratories.jpg
  colleges/northbridge-institute-of-technology/library.jpg
  colleges/northbridge-institute-of-technology/hostel.jpg
  colleges/northbridge-institute-of-technology/sports.jpg
  colleges/northbridge-institute-of-technology/cafeteria.jpg
  colleges/northbridge-institute-of-technology/student-life.jpg
  colleges/lakeview-university/cover.jpg
  colleges/lakeview-university/campus.jpg
  colleges/lakeview-university/academic-buildings.jpg
  colleges/lakeview-university/classrooms.jpg
  colleges/lakeview-university/laboratories.jpg
  colleges/lakeview-university/library.jpg
  colleges/lakeview-university/hostel.jpg
  colleges/lakeview-university/sports.jpg
  colleges/lakeview-university/cafeteria.jpg
  colleges/lakeview-university/student-life.jpg
  colleges/riverside-business-school/cover.jpg
  colleges/riverside-business-school/campus.jpg
  colleges/riverside-business-school/academic-buildings.jpg
  colleges/riverside-business-school/classrooms.jpg
  colleges/riverside-business-school/laboratories.jpg
  colleges/riverside-business-school/library.jpg
  colleges/riverside-business-school/hostel.jpg
  colleges/riverside-business-school/sports.jpg
  colleges/riverside-business-school/cafeteria.jpg
  colleges/riverside-business-school/student-life.jpg
  colleges/summit-science-college/cover.jpg
  colleges/summit-science-college/campus.jpg
  colleges/summit-science-college/academic-buildings.jpg
  colleges/summit-science-college/classrooms.jpg
  colleges/summit-science-college/laboratories.jpg
  colleges/summit-science-college/library.jpg
  colleges/summit-science-college/hostel.jpg
  colleges/summit-science-college/sports.jpg
  colleges/summit-science-college/cafeteria.jpg
  colleges/summit-science-college/student-life.jpg
  colleges/harbor-state-university/cover.jpg
  colleges/harbor-state-university/campus.jpg
  colleges/harbor-state-university/academic-buildings.jpg
  colleges/harbor-state-university/classrooms.jpg
  colleges/harbor-state-university/laboratories.jpg
  colleges/harbor-state-university/library.jpg
  colleges/harbor-state-university/hostel.jpg
  colleges/harbor-state-university/sports.jpg
  colleges/harbor-state-university/cafeteria.jpg
  colleges/harbor-state-university/student-life.jpg

Student-submitted photos shown in Reality Check (students/<college-id>-<topic>.jpg), e.g.:
  students/northbridge-institute-of-technology-hostel-facilities.jpg
  students/northbridge-institute-of-technology-infrastructure.jpg
  students/northbridge-institute-of-technology-campus-life.jpg
  students/lakeview-university-hostel-facilities.jpg
  students/lakeview-university-infrastructure.jpg
  students/lakeview-university-campus-life.jpg
  students/riverside-business-school-hostel-facilities.jpg
  students/riverside-business-school-infrastructure.jpg
  students/riverside-business-school-campus-life.jpg
  students/summit-science-college-hostel-facilities.jpg
  students/summit-science-college-infrastructure.jpg
  students/summit-science-college-campus-life.jpg
  students/harbor-state-university-hostel-facilities.jpg
  students/harbor-state-university-infrastructure.jpg
  students/harbor-state-university-campus-life.jpg

Videos: put MP4 files in public/videos/<college-id>/ and register them in src/data/media.ts → videoOverrides, e.g.
  'lakeview-university:Campus Walkthrough': { src: '/videos/lakeview-university/walkthrough.mp4' }
or an official https embed: { embed: 'https://www.youtube.com/embed/<id>' } (only for videos you may embed).
