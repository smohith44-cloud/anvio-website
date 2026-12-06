import circuitVoyageThumb from '../assets/workshops/circuit-voyage-thumb.jpg';
import circuitVoyageFull from '../assets/workshops/circuit-voyage-full.jpg';
import cProgrammingThumb from '../assets/workshops/c-programming-workshop-thumb.jpg';
import cProgrammingFull from '../assets/workshops/c-programming-workshop-full.jpg';

export const workshops = [
  {
    id: 'circuit-voyage',
    title: 'Circuit Voyage: A 5-Day Hardware Workshop',
    duration: '5 Days',
    // TODO: add workshop description, topics, and date/venue/fee
    description: '',
    topics: [],
    logistics: '',
    poster: {
      thumb: circuitVoyageThumb,
      full: circuitVoyageFull,
      width: 1254,
      height: 1254,
      aspectRatio: '1 / 1',
      alt: 'Circuit Voyage 5-Day Hardware Workshop poster',
    },
  },
  {
    id: 'c-programming-workshop',
    title: 'C Programming Workshop: A 5-Day Programming Workshop',
    duration: '5 Days',
    // TODO: add workshop description, topics, and date/venue/fee
    description: '',
    topics: [],
    logistics: '',
    poster: {
      thumb: cProgrammingThumb,
      full: cProgrammingFull,
      width: 1254,
      height: 1254,
      aspectRatio: '1 / 1',
      alt: 'C Programming Workshop 5-Day Programming Workshop poster',
    },
  },
];
