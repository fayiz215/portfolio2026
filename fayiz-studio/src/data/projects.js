const youtubeProject = (id) => ({
  thumbnail: `https://img.youtube.com/vi/${id}/hqdefault.jpg`,
  embedUrl: `https://www.youtube.com/embed/${id}`
});

export const projects = [
  {
    name: 'ENGLISH RIDDLE QUIZ',
    category: 'IT Project',
    number: '01',
    theme: '#1A1953',
    ink: '#ffffff',
    media: 'YouTube Video',
    url: 'https://www.youtube.com/watch?v=40G5m-Gov6E',
    ...youtubeProject('40G5m-Gov6E')
  },
  {
    name: 'English Project',
    category: 'English Project',
    number: '02',
    theme: '#2F2FE4',
    ink: '#ffffff',
    media: 'YouTube Video',
    url: 'https://youtu.be/qDTeN3EWmtY',
    ...youtubeProject('qDTeN3EWmtY')
  },
  {
    name: 'Tahfidz Project',
    category: 'Tahfidz',
    number: '03',
    theme: '#162E93',
    ink: '#ffffff',
    media: 'Google Drive',
    url: 'https://drive.google.com/file/d/1pMqBepS30Bei6gQ2vLs34Sskii8tnYaC/view?usp=sharing',
    thumbnail: 'https://drive.google.com/thumbnail?id=1pMqBepS30Bei6gQ2vLs34Sskii8tnYaC&sz=w1200',
    embedUrl: 'https://drive.google.com/file/d/1pMqBepS30Bei6gQ2vLs34Sskii8tnYaC/preview'
  }
];
