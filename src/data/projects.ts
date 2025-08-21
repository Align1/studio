export type ProjectItem = {
  id: number;
  title: string;
  description: string;
  time: string;
  image: string;
  hint: string;
};

export type ProjectBuckets = {
  daily: ProjectItem[];
  weekly: ProjectItem[];
  monthly: ProjectItem[];
};

export const projectData: ProjectBuckets = {
  daily: [
    { id: 1, title: 'Project A', description: '8:00 AM - 12:00 PM', time: '4h 0m 0s', image: 'https://placehold.co/100x100.png', hint: 'abstract art' },
    { id: 2, title: 'Meeting with Client', description: '1:00 PM - 3:00 PM', time: '2h 0m 0s', image: 'https://placehold.co/100x100.png', hint: 'neutral tones' },
    { id: 3, title: 'Project B', description: '3:30 PM - 5:30 PM', time: '2h 0m 0s', image: 'https://placehold.co/100x100.png', hint: 'minimalist design' },
  ],
  weekly: [
    { id: 1, title: 'Project A', description: 'Project A', time: '20h 0m 0s', image: 'https://placehold.co/100x100.png', hint: 'abstract shape' },
    { id: 2, title: 'Meeting with Client', description: 'Meeting with Client', time: '10h 0m 0s', image: 'https://placehold.co/100x100.png', hint: 'archway beige' },
    { id: 3, title: 'Project B', description: 'Project B', time: '15h 0m 0s', image: 'https://placehold.co/100x100.png', hint: 'lines art' },
  ],
  monthly: [
    { id: 1, title: 'Project A', description: 'Project A', time: '80h 0m 0s', image: 'https://placehold.co/100x100.png', hint: 'simple form' },
    { id: 2, title: 'Meeting with Client', description: 'Meeting with Client', time: '40h 0m 0s', image: 'https://placehold.co/100x100.png', hint: 'geometric design' },
    { id: 3, title: 'Project B', description: 'Project B', time: '60h 0m 0s', image: 'https://placehold.co/100x100.png', hint: 'modern sculpture' },
  ]
}
