Until real videos are supplied, every tour plays a sample slideshow tour (illustrated scenes with play/pause, next/previous and full-screen).
To use a real video: put an MP4 in public/videos/<college-id>/ and register it in src/data/media.ts -> videoOverrides, e.g.
  'lakeview-university:Campus Walkthrough': { src: '/videos/lakeview-university/walkthrough.mp4' }
or an https embed you are allowed to use: { embed: 'https://www.youtube.com/embed/<id>' }.
